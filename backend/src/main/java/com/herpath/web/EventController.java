package com.herpath.web;

import com.herpath.model.EventRegistration;
import com.herpath.repo.Repos.EventRegRepo;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.*;

@RestController
@RequestMapping("/api/events")
public class EventController {
    private record Ev(long id, int inDays, String title, String place, String blurb) {}
    private static final List<Ev> EVENTS = List.of(
        new Ev(1, 10, "Resume Writing Workshop", "Pune (and online)", "Build a one-page resume that gets past screening. Bring your draft for live feedback."),
        new Ev(2, 24, "Interview Skills Seminar", "Online", "Common questions, strong answers and how to handle nerves. Includes mock interviews."),
        new Ev(3, 38, "Returning to Work: Career Break Clinic", "Pune", "Plan a confident return after a career break, from refreshing skills to explaining the gap."),
        new Ev(4, 52, "Women in Tech Meet-up", "Mumbai", "Meet developers, designers and data professionals. Short talks followed by networking."));

    private final EventRegRepo regs;
    public EventController(EventRegRepo regs) { this.regs = regs; }

    @GetMapping
    public List<Map<String, Object>> list(Authentication auth) {
        Long me = (auth != null && auth.getPrincipal() instanceof Long l) ? l : null;
        List<Map<String, Object>> out = new ArrayList<>();
        for (Ev e : EVENTS) {
            Map<String, Object> m = new LinkedHashMap<>();
            m.put("id", e.id()); m.put("title", e.title()); m.put("date", LocalDate.now().plusDays(e.inDays()).toString());
            m.put("place", e.place()); m.put("blurb", e.blurb());
            m.put("registered", me != null && regs.existsByEventIdAndUserId(e.id(), me));
            out.add(m);
        }
        return out;
    }

    @PostMapping("/{id}/register")
    public Map<String, Boolean> register(@PathVariable long id, Authentication auth) {
        if (EVENTS.stream().noneMatch(e -> e.id() == id)) throw new ApiException(org.springframework.http.HttpStatus.NOT_FOUND, "Event not found.");
        Long me = (Long) auth.getPrincipal();
        if (!regs.existsByEventIdAndUserId(id, me)) regs.save(new EventRegistration(id, me));
        return Map.of("ok", true);
    }
}
