package org.awesome.websocket;

import org.awesome.auth.PlayerPrincipal;
import org.awesome.auth.PlayerTokens;
import org.awesome.database.operations.BanOperations;
import org.awesome.util.LogType;
import org.awesome.util.Logger;
import org.springframework.context.annotation.Configuration;
import org.springframework.messaging.Message;
import org.springframework.messaging.MessageChannel;
import org.springframework.messaging.simp.SimpMessageType;
import org.springframework.messaging.simp.config.ChannelRegistration;
import org.springframework.messaging.simp.config.MessageBrokerRegistry;
import org.springframework.messaging.simp.stomp.StompCommand;
import org.springframework.messaging.simp.stomp.StompEncoder;
import org.springframework.messaging.simp.stomp.StompHeaderAccessor;
import org.springframework.messaging.support.ChannelInterceptor;
import org.springframework.messaging.support.MessageHeaderAccessor;
import org.springframework.scheduling.concurrent.ThreadPoolTaskScheduler;
import org.springframework.util.AntPathMatcher;
import org.springframework.web.socket.CloseStatus;
import org.springframework.web.socket.TextMessage;
import org.springframework.web.socket.WebSocketHandler;
import org.springframework.web.socket.WebSocketMessage;
import org.springframework.web.socket.WebSocketSession;
import org.springframework.web.socket.config.annotation.EnableWebSocketMessageBroker;
import org.springframework.web.socket.config.annotation.StompEndpointRegistry;
import org.springframework.web.socket.config.annotation.WebSocketMessageBrokerConfigurer;
import org.springframework.web.socket.config.annotation.WebSocketTransportRegistration;
import org.springframework.web.socket.handler.WebSocketHandlerDecorator;
import org.springframework.web.socket.handler.WebSocketHandlerDecoratorFactory;

import java.io.IOException;
import java.security.Principal;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Configuration
@EnableWebSocketMessageBroker
public class WebSocketConfig implements WebSocketMessageBrokerConfigurer {
    public static final Map<String, WebSocketSession> WS_SESSIONS = new ConcurrentHashMap<>();
    private static final String USER_PREFIX = "/user/";
    private static final String CLIENT_PREFIX = "/client/";
    private static final String SERVER_PREFIX = "/server/";
    private static final AntPathMatcher pathMatcher = new AntPathMatcher();
    private static final long HEARTBEAT_MS = 10000;

    @Override
    public void registerStompEndpoints(StompEndpointRegistry registry) {
        registry.addEndpoint("/ws").setAllowedOriginPatterns("*");
        registry.setPreserveReceiveOrder(true);
    }

    @Override
    public void configureMessageBroker(MessageBrokerRegistry registry) {
        ThreadPoolTaskScheduler scheduler = new ThreadPoolTaskScheduler();
        scheduler.setPoolSize(1);
        scheduler.setThreadNamePrefix("ws-heartbeat-");
        scheduler.initialize();

        registry.enableSimpleBroker("/client", "/user", "/queue")
            .setHeartbeatValue(new long[] { HEARTBEAT_MS, HEARTBEAT_MS })
            .setTaskScheduler(scheduler);
        registry.setApplicationDestinationPrefixes("/server");
        registry.setUserDestinationPrefix("/user");
        registry.setPreservePublishOrder(true);
    }

    @Override
    public void configureWebSocketTransport(WebSocketTransportRegistration registry) {
        registry.addDecoratorFactory(new WebSocketHandlerDecoratorFactory() {
            @Override
            public WebSocketHandlerDecorator decorate(WebSocketHandler handler) {
                return new WebSocketHandlerDecorator(handler) {

                    @Override
                    public void afterConnectionEstablished(WebSocketSession session) throws Exception {
                        WS_SESSIONS.put(session.getId(), session);
                        super.afterConnectionEstablished(session);
                    }

                    @Override
                    public void handleMessage(WebSocketSession session, WebSocketMessage<?> message) throws Exception {
                        if(WS_SESSIONS.containsKey(session.getId())) {
                            super.handleMessage(session, message);
                        }
                    }

                    @Override
                    public void afterConnectionClosed(WebSocketSession session, CloseStatus closeStatus) throws Exception {
                        WS_SESSIONS.remove(session.getId());
                        PacketLimit.forget(session.getId());
                        super.afterConnectionClosed(session, closeStatus);
                    }
                };
            }
        });
    }

    @Override
    public void configureClientInboundChannel(ChannelRegistration registration) {
        registration.interceptors(new ChannelInterceptor() {
            @Override
            public Message<?> preSend(Message<?> message, MessageChannel channel) {
                StompHeaderAccessor accessor = MessageHeaderAccessor.getAccessor(message, StompHeaderAccessor.class);
                if(accessor == null) {
                    return message;
                }

                if(!PacketLimit.tryUse(accessor)) {
                    PacketLimit.kickSpammer(accessor);
                    return null;
                }

                if(StompCommand.CONNECT.equals(accessor.getCommand())) {
                    return authenticate(message, accessor);
                }

                if(!isAllowed(accessor)) {
                    Logger.log(LogType.WARN, "Blocked " + accessor.getCommand() + " to " + accessor.getDestination() + " from " + accessor.getUser());
                    return null;
                }

                return message;
            }
        });
    }

    private static Message<?> authenticate(Message<?> message, StompHeaderAccessor accessor) {
        PlayerPrincipal player = PlayerTokens.readAccessToken(accessor.getFirstNativeHeader("token"));
        if(player == null) {
            rejectConnection(accessor.getSessionId(), "Invalid or expired token");
            return null;
        }

        if(BanOperations.getActiveBan(player.world().getSchema(), player.id()) != null) {
            rejectConnection(accessor.getSessionId(), "Banned");
            return null;
        }

        accessor.setUser(player);

        return message;
    }

    private static boolean isAllowed(StompHeaderAccessor accessor) {
        String destination = accessor.getDestination();
        SimpMessageType type = accessor.getMessageType();
        if(type == SimpMessageType.MESSAGE) {
            return destination != null && destination.startsWith(SERVER_PREFIX);
        }

        return type != SimpMessageType.SUBSCRIBE || canSubscribe(accessor.getUser(), destination);
    }

    private static boolean canSubscribe(Principal user, String destination) {
        if(user == null || destination == null || pathMatcher.isPattern(destination)) {
            return false;
        }

        return destination.startsWith(CLIENT_PREFIX) || destination.startsWith(USER_PREFIX + user.getName() + "/");
    }

    private static void rejectConnection(String sessionId, String reason) {
        WebSocketSession session = WS_SESSIONS.get(sessionId);
        if(session == null) {
            return;
        }

        StompHeaderAccessor errorFrame = StompHeaderAccessor.create(StompCommand.ERROR);
        errorFrame.setMessage(reason);
        byte[] frame = new StompEncoder().encode(errorFrame.getMessageHeaders(), new byte[0]);

        try {
            session.sendMessage(new TextMessage(frame));
            session.close(CloseStatus.POLICY_VIOLATION);
        } catch(IOException error) {
            Logger.log(LogType.WARN, "Failed to reject connection " + sessionId);
        }
    }
}
