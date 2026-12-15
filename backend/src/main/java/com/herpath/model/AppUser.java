package com.herpath.model;

import jakarta.persistence.*;

@Entity
@Table(name = "app_user")
public class AppUser {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false) private String name;
    @Column(nullable = false, unique = true) private String email;
    @Column(nullable = false) private String passwordHash;
    @Enumerated(EnumType.STRING) @Column(nullable = false) private Role role;
    private String situation; // break, education, business, fresh, change (seekers only)
    private String field;
    private String experience;
    private String languages;
    @Column(length = 500) private String bio;

    public Long getId() { return id; }
    public String getName() { return name; } public void setName(String v) { name = v; }
    public String getEmail() { return email; } public void setEmail(String v) { email = v; }
    public String getPasswordHash() { return passwordHash; } public void setPasswordHash(String v) { passwordHash = v; }
    public Role getRole() { return role; } public void setRole(Role v) { role = v; }
    public String getSituation() { return situation; } public void setSituation(String v) { situation = v; }
    public String getField() { return field; } public void setField(String v) { field = v; }
    public String getExperience() { return experience; } public void setExperience(String v) { experience = v; }
    public String getLanguages() { return languages; } public void setLanguages(String v) { languages = v; }
    public String getBio() { return bio; } public void setBio(String v) { bio = v; }
}
