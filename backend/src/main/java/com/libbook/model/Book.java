package com.libbook.model;

import jakarta.persistence.*;

@Entity
public class Book {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String title;
    private String author;
    private Long libraryId;
    private int availableCopies;

    protected Book() {}
    public Book(String title, String author, Long libraryId, int availableCopies) {
        this.title = title; this.author = author; this.libraryId = libraryId;
        this.availableCopies = availableCopies;
    }
    public Long getId() { return id; }
    public String getTitle() { return title; }
    public String getAuthor() { return author; }
    public Long getLibraryId() { return libraryId; }
    public int getAvailableCopies() { return availableCopies; }
}
