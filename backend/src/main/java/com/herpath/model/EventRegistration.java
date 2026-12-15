package com.herpath.model;

import jakarta.persistence.*;

@Entity
@Table(uniqueConstraints = @UniqueConstraint(columnNames = {"eventId", "userId"}))
public class EventRegistration {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    private Long eventId;
    private Long userId;
    public EventRegistration() {}
    public EventRegistration(Long eventId, Long userId) { this.eventId = eventId; this.userId = userId; }
    public Long getEventId() { return eventId; }
    public Long getUserId() { return userId; }
}
