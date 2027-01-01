package org.awesome.game.redemption;

public interface GoldenPath {
    int getRank(String schema, int userId);

    boolean canRankUp(String schema, int userId);

    int getRankItem(int rank);

    void reachRank(String schema, int userId, int rank);
}
