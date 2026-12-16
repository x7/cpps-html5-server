package org.awesome.preflight;

import org.awesome.util.LogType;
import org.awesome.util.Logger;
import org.awesome.util.PortHelper;

import java.io.IOException;
import java.net.ServerSocket;

public class PortCheck {
    public static boolean checkPort() {
        try {
            new ServerSocket(PortHelper.getPort()).close();
            return true;
        } catch(IOException error) {
            Logger.log(LogType.ERROR, "Port " + PortHelper.getPort() + " can't be used, is the server already running? " + error.getMessage());
            return false;
        } catch(IllegalArgumentException | ExceptionInInitializerError error) {
            Logger.log(LogType.ERROR, "The server port is not valid it must be a number between 1 and 65535");
            return false;
        }
    }
}
