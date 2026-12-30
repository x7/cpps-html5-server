package org.awesome.game.mail;

import org.awesome.database.operations.InventoryOperations;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.game.world.GameWorld;
import org.awesome.websocket.packets.Packet;

import java.time.LocalDate;
import java.time.YearMonth;
import java.time.format.DateTimeFormatter;
import java.time.temporal.ChronoUnit;
import java.util.Locale;

public class TourGuidePay {
    private static final int TOUR_GUIDE_HAT = 428;
    private static final int POSTCARD = 172;
    private static final int MONTHLY_COINS = 250;
    private static final DateTimeFormatter dateFormat = DateTimeFormatter.ofPattern("MMMM d, yyyy", Locale.ENGLISH);

    public static void payMissedMonths(Packet packet) {
        if(packet.world() != GameWorld.OLD) {
            return;
        }

        LocalDate hatDate = InventoryOperations.getObtainedDate(packet.schema(), packet.userId(), TOUR_GUIDE_HAT);
        LocalDate lastPaid = PenguinOperations.getLastPaycheck(packet.schema(), packet.userId());
        if(hatDate == null || lastPaid == null) {
            return;
        }

        LocalDate start = hatDate.isAfter(lastPaid) ? hatDate : lastPaid;
        YearMonth thisMonth = YearMonth.now();
        int months = (int) ChronoUnit.MONTHS.between(YearMonth.from(start), thisMonth);
        if(months <= 0 || !PenguinOperations.payMonths(packet.schema(), packet.userId(), lastPaid, thisMonth.atDay(1), months * MONTHLY_COINS)) {
            return;
        }

        for(int monthsAgo = months - 1; monthsAgo >= 0; monthsAgo--) {
            String payday = thisMonth.minusMonths(monthsAgo).atDay(1).format(dateFormat);
            MailManager.sendSystemPostcard(packet.world(), packet.userId(), packet.username(), POSTCARD, payday);
        }
    }
}
