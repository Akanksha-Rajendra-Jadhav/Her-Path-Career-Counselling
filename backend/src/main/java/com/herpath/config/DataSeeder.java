package com.herpath.config;

import com.herpath.model.*;
import com.herpath.repo.Repos.UserRepo;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import org.springframework.security.crypto.password.PasswordEncoder;

/** Demo counsellors (fictional). Password for all: demo1234  -  change or remove before any real deployment. */
@Component
public class DataSeeder implements CommandLineRunner {
    private final UserRepo users; private final PasswordEncoder enc;
    public DataSeeder(UserRepo users, PasswordEncoder enc) { this.users = users; this.enc = enc; }

    @Override
    public void run(String... args) {
        seedAdmin();
        if (users.count() > 1) return; // counsellors already seeded
        String[][] c = {
            {"Dr. Meera Kulkarni", "meera@demo.herpath", "Technology & Engineering", "12 years", "English, Hindi, Marathi", "Former engineering lead. Helps students and career-changers move into software, data and security roles."},
            {"Anjali Deshmukh", "anjali@demo.herpath", "Returning to Work", "9 years", "English, Hindi, Marathi", "Specialises in career-break returns, confidence rebuilding and returnship programmes."},
            {"Prof. Sunita Rao", "sunita@demo.herpath", "Education & Higher Studies", "15 years", "English, Hindi", "Guides students on degree choices, entrance exams, scholarships and study abroad."},
            {"Farah Sheikh", "farah@demo.herpath", "Business & Leadership", "10 years", "English, Hindi, Urdu", "Founder coach for women entrepreneurs and first-time managers."}};
        for (String[] r : c) {
            AppUser u = new AppUser();
            u.setName(r[0]); u.setEmail(r[1]); u.setRole(Role.COUNSELLOR); u.setField(r[2]);
            u.setExperience(r[3]); u.setLanguages(r[4]); u.setBio(r[5]); u.setPasswordHash(enc.encode("demo1234"));
            users.save(u);
        }
    }

    private void seedAdmin() {
        if (users.existsByEmailIgnoreCase("admin@demo.herpath")) return;
        AppUser a = new AppUser();
        a.setName("Site Admin"); a.setEmail("admin@demo.herpath"); a.setRole(Role.ADMIN); a.setPasswordHash(enc.encode("demo1234"));
        users.save(a);
    }
}
