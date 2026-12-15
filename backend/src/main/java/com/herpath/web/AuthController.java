package com.herpath.web;

import com.herpath.config.JwtService;
import com.herpath.model.*;
import com.herpath.repo.Repos.UserRepo;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class AuthController {
    public record RegisterReq(@NotBlank(message = "Enter your name.") String name,
                              @Email(message = "Enter a valid email.") @NotBlank(message = "Enter a valid email.") String email,
                              @Size(min = 6, message = "Password must be at least 6 characters.") String password,
                              String role,
                              String situation) {}
    public record LoginReq(String email, String password) {}

    private final UserRepo users; private final PasswordEncoder enc; private final JwtService jwt;
    public AuthController(UserRepo users, PasswordEncoder enc, JwtService jwt) { this.users = users; this.enc = enc; this.jwt = jwt; }

    @PostMapping("/auth/register")
    public Map<String, Object> register(@Valid @RequestBody RegisterReq r) {
        if (users.existsByEmailIgnoreCase(r.email())) throw new ApiException(HttpStatus.CONFLICT, "That email is already registered.");
        AppUser u = new AppUser();
        u.setName(r.name().trim()); u.setEmail(r.email().trim()); u.setPasswordHash(enc.encode(r.password()));
        u.setRole("COUNSELLOR".equals(r.role()) ? Role.COUNSELLOR : Role.USER); // ADMIN-style roles can never be self-assigned
        if (u.getRole() == Role.USER && r.situation() != null && java.util.Set.of("break", "education", "business", "fresh", "change").contains(r.situation())) u.setSituation(r.situation());
        if (u.getRole() == Role.COUNSELLOR) { u.setField("General Career Guidance"); u.setExperience("New"); u.setLanguages("English"); u.setBio("New counsellor on Her Path."); }
        users.save(u);
        return Map.of("token", jwt.create(u), "user", Views.user(u));
    }

    @PostMapping("/auth/login")
    public Map<String, Object> login(@RequestBody LoginReq r) {
        AppUser u = users.findByEmailIgnoreCase(r.email() == null ? "" : r.email()).orElse(null);
        if (u == null || r.password() == null || !enc.matches(r.password(), u.getPasswordHash()))
            throw new ApiException(HttpStatus.UNAUTHORIZED, "Incorrect email or password.");
        return Map.of("token", jwt.create(u), "user", Views.user(u));
    }

    @GetMapping("/me")
    public Map<String, Object> me(Authentication auth) {
        return Views.user(users.findById((Long) auth.getPrincipal()).orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "Please log in.")));
    }
}
