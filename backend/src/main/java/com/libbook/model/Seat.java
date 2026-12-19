package com.libbook.model;

import jakarta.persistence.*;

@Entity
public class Seat {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private Long libraryId;
    private String seatCode;
    private boolean available;

    protected Seat() {}
    public Seat(Long libraryId, String seatCode, boolean available) {
        this.libraryId = libraryId; this.seatCode = seatCode; this.available = available;
    }
    public Long getId() { return id; }
    public Long getLibraryId() { return libraryId; }
    public String getSeatCode() { return seatCode; }
    public boolean isAvailable() { return available; }
}
