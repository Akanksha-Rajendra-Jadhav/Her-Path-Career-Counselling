package com.herpath.model;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
public class Assessment {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false) private Long userId;
    @Column(nullable = false) private String answers; // "5,4,2,..." (12 values)
    @Column(nullable = false) private Instant createdAt = Instant.now();

    public Long getId() { return id; }
    public Long getUserId() { return userId; } public void setUserId(Long v) { userId = v; }
    public String getAnswers() { return answers; } public void setAnswers(String v) { answers = v; }
    public Instant getCreatedAt() { return createdAt; }
}
