package com.herpath.web;

import com.herpath.model.ContactMessage;
import com.herpath.repo.ContactRepo;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/contact")
public class ContactController {
    public record ContactReq(String name, String email, String message) {}
    private final ContactRepo repo;
    public ContactController(ContactRepo repo) { this.repo = repo; }

    @PostMapping
    public Map<String, Boolean> send(@RequestBody ContactReq r) {
        if (r.name() == null || r.name().isBlank() || r.email() == null || !r.email().contains("@") || r.message() == null || r.message().isBlank())
            throw new ApiException(HttpStatus.BAD_REQUEST, "Please fill in your name, a valid email and a message.");
        ContactMessage m = new ContactMessage();
        m.setName(r.name().trim()); m.setEmail(r.email().trim());
        String text = r.message().trim();
        m.setMessage(text.substring(0, Math.min(1000, text.length())));
        repo.save(m);
        return Map.of("ok", true);
    }
}
