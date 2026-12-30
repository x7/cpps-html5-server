package org.awesome.game.mail;

import org.awesome.database.operations.InventoryOperations;
import org.awesome.database.operations.PenguinOperations;
import org.awesome.game.epf.EpfAgents;
import org.awesome.game.world.GameWorld;
import org.awesome.websocket.packets.Packet;

import java.time.LocalDate;
import java.time.YearMonth;
import java.time.format.DateTimeFormatter;
import java.time.temporal.ChronoUnit;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;

public class MonthlyPay {
    private record Job(int itemId, int postcard, int coins, Set<GameWorld> worlds) {
    }

    private static final int TOUR_GUIDE_HAT = 428;
    private static final List<Job> JOBS = List.of(
        new Job(TOUR_GUIDE_HAT, 172, 250, Set.of(GameWorld.OLD)),
        new Job(EpfAgents.SPY_PHONE, 184, 350, Set.of(GameWorld.OLD, GameWorld.MODERN))
    );
    private static final DateTimeFormatter dateFormat = DateTimeFormatter.ofPattern("MMMM d, yyyy", Locale.ENGLISH);

    public static void payMissedMonths(Packet packet) {
        LocalDate lastPaid = PenguinOperations.getLastPaycheck(packet.schema(), packet.userId());
        LocalDate payday = LocalDate.now().withDayOfMonth(1);
        if(lastPaid == null || !lastPaid.isBefore(payday)) {
            return;
        }

        Map<Job, Integer> missedMonths = new LinkedHashMap<>();
        for(Job job : JOBS) {
            missedMonths.put(job, countMissedMonths(packet, job, lastPaid, payday));
        }

        int coins = missedMonths.entrySet().stream().mapToInt(entry -> entry.getKey().coins() * entry.getValue()).sum();
        if(coins == 0 || !PenguinOperations.payMonths(packet.schema(), packet.userId(), lastPaid, payday, coins)) {
            return;
        }

        missedMonths.forEach((job, months) -> sendPostcards(packet, job, months, payday));
    }

    private static int countMissedMonths(Packet packet, Job job, LocalDate lastPaid, LocalDate payday) {
        if(!job.worlds().contains(packet.world())) {
            return 0;
        }

        LocalDate hired = InventoryOperations.getObtainedDate(packet.schema(), packet.userId(), job.itemId());
        if(hired == null) {
            return 0;
        }

        LocalDate start = hired.isAfter(lastPaid) ? hired : lastPaid;

        return Math.max(0, (int) ChronoUnit.MONTHS.between(YearMonth.from(start), YearMonth.from(payday)));
    }

    private static void sendPostcards(Packet packet, Job job, int months, LocalDate payday) {
        for(int monthsAgo = months - 1; monthsAgo >= 0; monthsAgo--) {
            String date = payday.minusMonths(monthsAgo).format(dateFormat);
            MailManager.sendSystemPostcard(packet.world(), packet.userId(), packet.username(), job.postcard(), date);
        }
    }
}
