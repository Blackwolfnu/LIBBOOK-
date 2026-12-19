package com.libbook.model;

import jakarta.persistence.*;

@Entity
public class Library {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    private String city;
    private String address;
    private String openingHours;

    protected Library() {}
    public Library(String name, String city, String address, String openingHours) {
        this.name = name; this.city = city; this.address = address; this.openingHours = openingHours;
    }
    public Long getId() { return id; }
    public String getName() { return name; }
    public String getCity() { return city; }
    public String getAddress() { return address; }
    public String getOpeningHours() { return openingHours; }
}
