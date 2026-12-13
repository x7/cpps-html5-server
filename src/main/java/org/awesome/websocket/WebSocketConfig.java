package org.awesome.websocket;

import org.awesome.auth.PlayerPrincipal;
import org.awesome.auth.PlayerTokens;
import org.springframework.context.annotation.Configuration;
import org.springframework.messaging.Message;
import org.springframework.messaging.MessageChannel;
import org.springframework.messaging.simp.config.ChannelRegistration;
import org.springframework.messaging.simp.config.MessageBrokerRegistry;
import org.springframework.messaging.simp.stomp.StompCommand;
import org.springframework.messaging.simp.stomp.StompEncoder;
import org.springframework.messaging.simp.stomp.StompHeaderAccessor;
import org.springframework.messaging.support.ChannelInterceptor;
import org.springframework.messaging.support.MessageHeaderAccessor;
import org.springframework.scheduling.concurrent.ThreadPoolTaskScheduler;
import org.springframework.web.socket.CloseStatus;
import org.springframework.web.socket.TextMessage;
import org.springframework.web.socket.WebSocketSession;
import org.springframework.web.socket.config.annotation.*;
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
    private static final long HEARTBEAT_MS = 10000;

    @Override
    public void registerStompEndpoints(StompEndpointRegistry registry) {
        registry.addEndpoint("/ws").
                setAllowedOriginPatterns("*");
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
    }

    @Override
    public void configureWebSocketTransport(WebSocketTransportRegistration registry) {
        registry.addDecoratorFactory(new WebSocketHandlerDecoratorFactory() {
            @Override
            public WebSocketHandlerDecorator decorate(org.springframework.web.socket.WebSocketHandler handler) {
                return new WebSocketHandlerDecorator(handler) {

                    @Override
                    public void afterConnectionEstablished(WebSocketSession session) throws Exception {
                        WS_SESSIONS.put(session.getId(), session);
                        super.afterConnectionEstablished(session);
                    }

                    @Override
                    public void afterConnectionClosed(WebSocketSession session, CloseStatus closeStatus) throws Exception {
                        WS_SESSIONS.remove(session.getId());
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

                if(StompCommand.CONNECT.equals(accessor.getCommand())) {
                    return authenticate(message, accessor);
                }

                if(StompCommand.SUBSCRIBE.equals(accessor.getCommand()) && !canSubscribe(accessor)) {
                    System.out.println("Blocked " + accessor.getUser() + " from subscribing to " + accessor.getDestination());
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

        accessor.setUser(player);

        return message;
    }

    private static boolean canSubscribe(StompHeaderAccessor accessor) {
        String destination = accessor.getDestination();
        if(destination == null || !destination.startsWith(USER_PREFIX)) {
            return true;
        }

        Principal user = accessor.getUser();

        return user != null && destination.startsWith(USER_PREFIX + user.getName() + "/");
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
            System.out.println("Failed to reject connection " + sessionId);
        }
    }

    @Override
    public void configureClientOutboundChannel(ChannelRegistration registration) {
        registration.interceptors(new ChannelInterceptor() {
            @Override
            public Message<?> preSend(Message<?> message, MessageChannel channel) {
                StompHeaderAccessor accessor = StompHeaderAccessor.wrap(message);

                if (accessor.getDestination() != null && accessor.getDestination().contains("join_room")) {
                    System.out.println("=== OUTBOUND join_room MESSAGE ===");
                    System.out.println("Destination: " + accessor.getDestination());
                    System.out.println("Message type: " + accessor.getMessageType());
                    System.out.println("Session: " + accessor.getSessionId());
                }

                return message;
            }
        });
    }
}