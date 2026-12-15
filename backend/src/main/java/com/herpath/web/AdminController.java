package com.herpath.web;

import com.herpath.model.*;
import com.herpath.repo.ContactRepo;
import com.herpath.repo.Repos.SessionRepo;
import com.herpath.repo.Repos.UserRepo;
import org.springframework.data.domain.Sort;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.*;

/** Read-only views for the site owner. Only users with the ADMIN role can call these. */
@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {
    private final UserRepo users; private final SessionRepo sessions; private final ContactRepo contacts;
    public AdminController(UserRepo users, SessionRepo sessions, ContactRepo contacts) { this.users = users; this.sessions = sessions; this.contacts = contacts; }

    @GetMapping("/messages")
    public List<Map<String, Object>> messages() {
        List<Map<String, Object>> out = new ArrayList<>();
        for (ContactMessage c : contacts.findAll(Sort.by(Sort.Direction.DESC, "id"))) {
            Map<String, Object> m = new LinkedHashMap<>();
            m.put("id", c.getId()); m.put("name", c.getName()); m.put("email", c.getEmail());
            m.put("message", c.getMessage()); m.put("createdAt", c.getCreatedAt().toString());
            out.add(m);
        }
        return out;
    }

    @GetMapping("/sessions")
    public List<Map<String, Object>> sessions() {
        Map<Long, String> names = new HashMap<>();
        users.findAll().forEach(u -> names.put(u.getId(), u.getName()));
        List<Map<String, Object>> out = new ArrayList<>();
        for (CareerSession s : sessions.findAll(Sort.by(Sort.Direction.DESC, "id"))) {
            Map<String, Object> m = new LinkedHashMap<>();
            m.put("id", s.getId()); m.put("date", s.getDate()); m.put("slot", s.getSlot()); m.put("topic", s.getTopic()); m.put("status", s.getStatus());
            m.put("seekerName", names.getOrDefault(s.getSeekerId(), "Unknown")); m.put("counsellorName", names.getOrDefault(s.getCounsellorId(), "Unknown"));
            m.put("createdAt", s.getCreatedAt().toString());
            out.add(m);
        }
        return out;
    }

    @GetMapping("/users")
    public List<Map<String, Object>> users() {
        List<Map<String, Object>> out = new ArrayList<>();
        for (AppUser u : users.findAll(Sort.by(Sort.Direction.DESC, "id"))) out.add(Views.user(u)); // never includes password hashes
        return out;
    }
}
