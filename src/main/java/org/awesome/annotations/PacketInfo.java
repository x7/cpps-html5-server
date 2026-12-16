package org.awesome.annotations;

import org.awesome.websocket.packets.PacketTypes;

import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;

@Retention(RetentionPolicy.RUNTIME)
@Target(ElementType.TYPE)
public @interface PacketInfo {
    PacketTypes packetType();

    boolean old() default false;

    boolean modern() default true;

    boolean inServer() default false;
}
