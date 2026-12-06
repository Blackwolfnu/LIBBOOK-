package com.libbook.controller;

import com.libbook.model.Book;
import com.libbook.repository.BookRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/books")
@CrossOrigin
public class BookController {
    private final BookRepository repository;
    public BookController(BookRepository repository) { this.repository = repository; }

    @GetMapping
    public List<Book> searchBooks(@RequestParam(defaultValue = "") String query,
                                  @RequestParam(required = false) Long libraryId) {
        if (libraryId != null) return repository.findByLibraryId(libraryId);
        if (query.isBlank()) return repository.findAll();
        return repository.findByTitleContainingIgnoreCaseOrAuthorContainingIgnoreCase(query, query);
    }
}
