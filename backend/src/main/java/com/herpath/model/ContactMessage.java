package com.herpath.model;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
public class ContactMessage {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false) private String name;
    @Column(nullable = false) private String email;
    @Column(nullable = false, length = 1000) private String message;
    @Column(nullable = false) private Instant createdAt = Instant.now();

    public Long getId() { return id; }
    public String getName() { return name; } public void setName(String v) { name = v; }
    public String getEmail() { return email; } public void setEmail(String v) { email = v; }
    public String getMessage() { return message; } public void setMessage(String v) { message = v; }
    public Instant getCreatedAt() { return createdAt; }
}
