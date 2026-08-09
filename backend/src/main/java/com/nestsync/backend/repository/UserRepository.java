package com.nestsync.backend.repository;

import com.nestsync.backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
    // Spring Boot is smart enough to write the SQL for these just by reading the method names!
    Optional<User> findByEmail(String email);
    boolean existsByEmail(String email);
}