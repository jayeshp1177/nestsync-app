package com.nestsync.backend.model;
import jakarta.persistence.*;

@Entity
@Table(name = "groceries")
public class GroceryItem {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String productTitle;
    private String category;
    private String quantity;
    private String member;

    // Add constructors, Getters, and Setters
    public GroceryItem() {}
    public Long getId() { return id; }
    public String getProductTitle() { return productTitle; }
    public void setProductTitle(String pt) { this.productTitle = pt; }
    public String getCategory() { return category; }
    public void setCategory(String cat) { this.category = cat; }
    public String getQuantity() { return quantity; }
    public void setQuantity(String q) { this.quantity = q; }
    public String getMember() { return member; }
    public void setMember(String m) { this.member = m; }
}