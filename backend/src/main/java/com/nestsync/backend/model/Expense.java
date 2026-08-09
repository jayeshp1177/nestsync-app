package com.nestsync.backend.model;

import jakarta.persistence.*;
import java.util.Map;
import java.util.HashMap;

@Entity
@Table(name = "expenses")
public class Expense {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String description;

    @Column(nullable = false)
    private Double amount;

    @Column(nullable = false)
    private String payerName;

    // --- THE MISSING PIECE ---
    // This tells the database to store our percentage map securely!
    @ElementCollection
    @CollectionTable(name = "expense_splits", joinColumns = @JoinColumn(name = "expense_id"))
    @MapKeyColumn(name = "roommate_name")
    @Column(name = "percentage")
    private Map<String, Integer> splits = new HashMap<>();

    public Expense() {
    }

    public Expense(String description, Double amount, String payerName) {
        this.description = description;
        this.amount = amount;
        this.payerName = payerName;
    }

    // --- Getters and Setters ---
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public Double getAmount() { return amount; }
    public void setAmount(Double amount) { this.amount = amount; }

    public String getPayerName() { return payerName; }
    public void setPayerName(String payerName) { this.payerName = payerName; }

    public Map<String, Integer> getSplits() { return splits; }
    public void setSplits(Map<String, Integer> splits) { this.splits = splits; }
}