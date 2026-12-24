package org.awesome.game.quests;

import java.util.List;

public class SafetyQuiz {
    public static final int SWEATER = 24042;
    private static final List<Integer> CORRECT_ANSWERS = List.of(3, 3, 1, 4, 1, 2);

    public static boolean isPassed(Object answers) {
        return CORRECT_ANSWERS.equals(answers);
    }
}
