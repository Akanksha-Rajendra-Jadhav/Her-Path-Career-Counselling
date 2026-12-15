package com.herpath.model;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
public class CareerSession {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false) private Long seekerId;
    @Column(nullable = false) private Long counsellorId;
    @Column(nullable = false) private String date; // yyyy-MM-dd
    @Column(nullable = false) private String slot; // HH:mm
    @Column(length = 300) private String topic;
    @Column(nullable = false) private String status = "PENDING"; // PENDING, CONFIRMED, DECLINED, CANCELLED
    @Column(nullable = false) private Instant createdAt = Instant.now();

    public Long getId() { return id; }
    public Long getSeekerId() { return seekerId; } public void setSeekerId(Long v) { seekerId = v; }
    public Long getCounsellorId() { return counsellorId; } public void setCounsellorId(Long v) { counsellorId = v; }
    public String getDate() { return date; } public void setDate(String v) { date = v; }
    public String getSlot() { return slot; } public void setSlot(String v) { slot = v; }
    public String getTopic() { return topic; } public void setTopic(String v) { topic = v; }
    public String getStatus() { return status; } public void setStatus(String v) { status = v; }
    public Instant getCreatedAt() { return createdAt; }
}
