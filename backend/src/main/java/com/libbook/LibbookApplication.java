package com.libbook;

import com.libbook.model.Book;
import com.libbook.model.Library;
import com.libbook.model.Seat;
import com.libbook.repository.BookRepository;
import com.libbook.repository.LibraryRepository;
import com.libbook.repository.SeatRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class LibbookApplication {
    public static void main(String[] args) {
        SpringApplication.run(LibbookApplication.class, args);
    }

    @Bean
    CommandLineRunner seedData(LibraryRepository libraries, BookRepository books, SeatRepository seats) {
        return args -> {
            if (libraries.count() > 0) return;

            Library central = libraries.save(new Library("Central Community Library",
                    "Tirupati", "Main Road, Tirupati", "09:00 AM - 08:00 PM"));
            Library reader = libraries.save(new Library("Readers' Corner",
                    "Tirupati", "Near Bus Stand, Tirupati", "08:00 AM - 09:00 PM"));
            libraries.save(new Library("Knowledge Hub",
                    "Chittoor", "Market Street, Chittoor", "09:30 AM - 07:00 PM"));

            books.save(new Book("Clean Code", "Robert C. Martin", central.getId(), 3));
            books.save(new Book("Effective Java", "Joshua Bloch", central.getId(), 1));
            books.save(new Book("The Alchemist", "Paulo Coelho", reader.getId(), 0));
            books.save(new Book("Introduction to Algorithms", "Thomas H. Cormen", reader.getId(), 2));

            for (int i = 1; i <= 20; i++) {
                seats.save(new Seat(central.getId(), "C-" + i, i <= 12));
            }
            for (int i = 1; i <= 12; i++) {
                seats.save(new Seat(reader.getId(), "R-" + i, i <= 5));
            }
        };
    }
}
