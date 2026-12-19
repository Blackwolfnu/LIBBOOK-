package com.libbook.repository;
import com.libbook.model.Seat;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface SeatRepository extends JpaRepository<Seat, Long> {
    List<Seat> findByLibraryId(Long libraryId);
}
