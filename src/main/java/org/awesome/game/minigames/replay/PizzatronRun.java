package org.awesome.game.minigames.replay;

import com.fasterxml.jackson.databind.JsonNode;
import org.awesome.util.JsonUtil;
import org.awesome.util.SeededRandom;

import java.util.Arrays;
import java.util.HashMap;
import java.util.Map;

// same rules as pizzatronOrders.js. where the sauce and toppings land comes from the client, everything else is worked out here
public class PizzatronRun extends GameReplay {
    private static final JsonNode data = JsonUtil.readGameData("replays/pizzatron.json");
    private static final int STEPS_PER_SECOND = 24;
    private static final int CANDY_ORDERS = 24;
    private static final int MAX_ORDERS = 40;
    private static final int MAX_FAILURES = 5;
    private static final int FAILURES_FOR_STAMP = 3;
    private static final int ORDERS_FOR_STAMP = 3;
    private static final int TOPPINGS = 4;
    private static final int PIZZA_START = -240;
    private static final int PIZZA_END = 900;
    private static final int FIRST_SPLAT = -300;
    private static final int LAST_SPLAT = -2;
    private static final int OVERFLOW_SPLAT = -111;

    private enum Mode { MAKE_ORDER, LOAD_PIZZAS, REMOVE_PIZZA, PLACE_PIZZA }

    private final int[] toppings = new int[TOPPINGS];
    private final Map<Integer, Integer> ordersServed = new HashMap<>();
    private SeededRandom random;
    private Mode mode = Mode.MAKE_ORDER;
    private JsonNode order;
    private boolean candy;
    private boolean sauce;
    private boolean hotsauce;
    private boolean cheese;
    private boolean perfect;
    private boolean moved;
    private boolean placedTopping;
    private int orderNumber = 1;
    private int pizzaX = PIZZA_START;
    private int speed;
    private int speedBoost;
    private int handicap;
    private int splat = FIRST_SPLAT;
    private int ordersMade;
    private int pizzasMade;
    private int failures;
    private int streak;
    private int coins;

    public PizzatronRun() {
        super(STEPS_PER_SECOND);
    }

    @Override
    protected int findScore() {
        return coins * 10;
    }

    @Override
    protected void event(String name, JsonNode move) {
        if(name.equals("start") && random == null) {
            candy = move.path(1).asInt() == 1;
            addStamp(candy ? findStamp("candy") : null);
            random = new SeededRandom(Math.clamp(move.path(2).asInt(), 1, Integer.MAX_VALUE - 1));
        }

        if(name.equals("pour")) {
            splat = splat + 1 > LAST_SPLAT ? FIRST_SPLAT : splat + 1;
        }

        if(name.equals("cheese")) {
            cheese = true;
        }

        int number = move.path(1).asInt();
        if(name.equals("topping") && number >= 1 && number <= TOPPINGS && !placedTopping) {
            toppings[number - 1]++;
            placedTopping = true;
        }
    }

    @Override
    protected void step(JsonNode input) {
        if(random == null || isOver()) {
            return;
        }

        // the speed changes after the toppings are placed, so it belongs to the step before this one
        if(moved) {
            updateSpeed();
        }

        moved = true;
        placedTopping = false;
        switch(mode) {
            case MAKE_ORDER -> makeOrder();
            case LOAD_PIZZAS -> loadPizza(input.asInt());
            case REMOVE_PIZZA -> removePizza();
            case PLACE_PIZZA -> {
                pizzaX = PIZZA_START;
                mode = Mode.MAKE_ORDER;
            }
        }
    }

    private boolean isOver() {
        return failures >= MAX_FAILURES || ordersMade >= MAX_ORDERS;
    }

    private void updateSpeed() {
        if(splat > OVERFLOW_SPLAT) {
            speed++;
            return;
        }

        for(JsonNode row : data.path("speeds")) {
            if(handicap <= row.path("max").asInt()) {
                speed = row.path(candy ? "candy" : "normal").asInt();
                return;
            }
        }
    }

    private void makeOrder() {
        int possible = candy ? CANDY_ORDERS : Math.min(pizzasMade, CANDY_ORDERS);
        if(perfect) {
            orderNumber = (int) Math.floor(random.next() * possible) + 1;
            perfect = false;
        }

        order = data.path("orders").path(orderNumber - 1 + (candy ? CANDY_ORDERS : 0));
        mode = Mode.LOAD_PIZZAS;
    }

    private void loadPizza(int covered) {
        boolean toppingsOk = true;
        for(int i = 0; i < TOPPINGS; i++) {
            toppingsOk &= checkTopping(toppings[i], order.path("toppings").path(i).asInt());
        }

        boolean saucesOk = sauce == order.path("sauce").asBoolean() && hotsauce == order.path("hotsauce").asBoolean();
        perfect = saucesOk && cheese == order.path("cheese").asBoolean() && toppingsOk;
        speedBoost += perfect ? 1 : 0;
        sauce = (covered & 1) != 0;
        hotsauce = (covered & 2) != 0;
        if(pizzaX < PIZZA_END) {
            pizzaX += speed + speedBoost;
            return;
        }

        mode = Mode.REMOVE_PIZZA;
    }

    private boolean checkTopping(int count, int wanted) {
        if(wanted > 0 || count == 0) {
            return count >= wanted;
        }

        speedBoost++;

        return false;
    }

    private void removePizza() {
        ordersMade++;
        streak = perfect ? streak + 1 : 0;
        handicap += perfect ? 1 : -1;
        if(perfect) {
            pizzasMade++;
            coins += candy ? 10 : 5;
            coins += findTip();
            earnPizzaStamps();
        }

        failures += perfect ? 0 : 1;
        addStamp(failures == FAILURES_FOR_STAMP ? findStamp("foodFiasco") : null);
        sauce = false;
        hotsauce = false;
        cheese = false;
        splat = FIRST_SPLAT;
        speedBoost = 0;
        Arrays.fill(toppings, 0);
        mode = Mode.PLACE_PIZZA;
    }

    private static Integer findStamp(String... path) {
        JsonNode stamp = data.path("stamps");
        for(String key : path) {
            stamp = stamp.path(key);
        }

        return stamp.isInt() ? stamp.asInt() : null;
    }

    private void earnPizzaStamps() {
        addStamp(findStamp("streaks", String.valueOf(streak)));
        addStamp(candy && streak == MAX_ORDERS ? findStamp("candyPerfect") : null);

        int served = ordersServed.merge(orderNumber, 1, Integer::sum);
        for(JsonNode row : data.path("stamps").path("orders")) {
            boolean isOrder = row.path("order").asInt() == orderNumber && row.path("candy").asBoolean() == candy;
            addStamp(isOrder && served == ORDERS_FOR_STAMP ? row.path("stamp").asInt() : null);
        }
    }

    private int findTip() {
        for(JsonNode combo : data.path("combos")) {
            if(streak >= combo.path("need").asInt()) {
                return combo.path("tip").asInt();
            }
        }

        return 0;
    }
}
