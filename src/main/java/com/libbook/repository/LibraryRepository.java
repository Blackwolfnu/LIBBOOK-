package com.libbook.repository;
import com.libbook.model.Library;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface LibraryRepository extends JpaRepository<Library, Long> {
    List<Library> findByCityContainingIgnoreCaseOrNameContainingIgnoreCase(String city, String name);
}
