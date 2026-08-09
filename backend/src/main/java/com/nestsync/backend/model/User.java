package com.nestsync.backend.model;

import jakarta.persistence.*; // <-- This is the new import needed for databases!

@Entity
@Table(name = "users") // Tells the database to name this table "users"
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY) // Automatically generates a unique ID (1, 2, 3...)
    private Long id;

    private String name;
    
    @Column(unique = true) // Ensures no two users can register with the same email
    private String email;
    
    private String password;

    // --- GETTERS AND SETTERS ---
    // (Keep your existing getters and setters here!)
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
}