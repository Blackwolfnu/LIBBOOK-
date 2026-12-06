package com.libbook.controller;

import com.libbook.model.Seat;
import com.libbook.repository.SeatRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/libraries/{libraryId}/seats")
@CrossOrigin
public class SeatController {
    private final SeatRepository repository;
    public SeatController(SeatRepository repository) { this.repository = repository; }

    @GetMapping
    public List<Seat> getSeats(@PathVariable Long libraryId) {
        return repository.findByLibraryId(libraryId);
    }
}
