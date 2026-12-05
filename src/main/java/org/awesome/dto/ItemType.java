package org.awesome.dto;

public enum ItemType {
    HEAD(1, "head"),
    FACE(2, "face"),
    NECK(3, "neck"),
    BODY(4, "body"),
    HAND(5, "hand"),
    FEET(6, "feet"),
    PIN(7, "pin"),
    BACKGROUND(8, "background"),
    AWARD(9, "award"),
    COLOR(10, "color");

    private final int id;
    private final String slot;

    ItemType(int id, String slot) {
        this.id = id;
        this.slot = slot;
    }

    public int getId() {
        return this.id;
    }

    public String getSlot() {
        return this.slot;
    }

    public static ItemType fromSlot(String slot) {
        for(ItemType type : values()) {
            if(type.slot.equals(slot)) {
                return type;
            }
        }

        return null;
    }
}
