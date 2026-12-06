package com.libbook.controller;

import com.libbook.model.Library;
import com.libbook.repository.LibraryRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/libraries")
@CrossOrigin
public class LibraryController {
    private final LibraryRepository repository;
    public LibraryController(LibraryRepository repository) { this.repository = repository; }

    @GetMapping
    public List<Library> getLibraries(@RequestParam(defaultValue = "") String search) {
        if (search.isBlank()) return repository.findAll();
        return repository.findByCityContainingIgnoreCaseOrNameContainingIgnoreCase(search, search);
    }
}
