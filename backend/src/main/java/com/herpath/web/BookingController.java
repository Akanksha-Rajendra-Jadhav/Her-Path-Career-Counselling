package com.herpath.web;

import com.herpath.model.*;
import com.herpath.repo.Repos.*;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.*;

@RestController
@RequestMapping("/api")
public class BookingController {
    public record BookReq(Long counsellorId, String date, String slot, String topic) {}
    public record StatusReq(String status) {}
    private static final Set<String> SLOTS = Set.of("10:00", "11:30", "14:00", "16:00");
    private static final List<String> ACTIVE = List.of("PENDING", "CONFIRMED");

    private final UserRepo users; private final SessionRepo sessions;
    public BookingController(UserRepo users, SessionRepo sessions) { this.users = users; this.sessions = sessions; }

    @GetMapping("/counsellors")
    public List<Map<String, Object>> counsellors() { return users.findByRole(Role.COUNSELLOR).stream().map(Views::user).toList(); }

    @GetMapping("/counsellors/{id}/busy")
    public List<String> busy(@PathVariable Long id, @RequestParam String date) {
        return sessions.findByCounsellorIdAndDateAndStatusIn(id, date, ACTIVE).stream().map(CareerSession::getSlot).toList();
    }

    @PostMapping("/sessions")
    @PreAuthorize("hasRole('USER')")
    @Transactional
    public Map<String, Object> book(@RequestBody BookReq r, Authentication auth) {
        if (r.counsellorId() == null || users.findById(r.counsellorId()).filter(u -> u.getRole() == Role.COUNSELLOR).isEmpty())
            throw new ApiException(HttpStatus.NOT_FOUND, "Counsellor not found.");
        LocalDate d;
        try { d = LocalDate.parse(r.date()); } catch (Exception e) { throw new ApiException(HttpStatus.BAD_REQUEST, "Choose a date and time."); }
        if (!d.isAfter(LocalDate.now())) throw new ApiException(HttpStatus.BAD_REQUEST, "Choose a future date.");
        if (r.slot() == null || !SLOTS.contains(r.slot())) throw new ApiException(HttpStatus.BAD_REQUEST, "Choose a date and time.");
        if (sessions.existsByCounsellorIdAndDateAndSlotAndStatusIn(r.counsellorId(), r.date(), r.slot(), ACTIVE))
            throw new ApiException(HttpStatus.CONFLICT, "That slot was just taken. Please pick another.");
        CareerSession s = new CareerSession();
        s.setSeekerId((Long) auth.getPrincipal()); s.setCounsellorId(r.counsellorId()); s.setDate(r.date()); s.setSlot(r.slot());
        s.setTopic(r.topic() == null ? "" : r.topic().trim().substring(0, Math.min(300, r.topic().trim().length())));
        return view(sessions.save(s));
    }

    @GetMapping("/sessions")
    public List<Map<String, Object>> mine(Authentication auth) {
        Long me = (Long) auth.getPrincipal();
        boolean counsellor = auth.getAuthorities().stream().anyMatch(a -> a.getAuthority().equals("ROLE_COUNSELLOR"));
        return (counsellor ? sessions.findByCounsellorIdOrderByDateAscSlotAsc(me) : sessions.findBySeekerIdOrderByDateAscSlotAsc(me)).stream().map(this::view).toList();
    }

    @PatchMapping("/sessions/{id}")
    @Transactional
    public Map<String, Object> update(@PathVariable Long id, @RequestBody StatusReq r, Authentication auth) {
        Long me = (Long) auth.getPrincipal();
        CareerSession s = sessions.findById(id).orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Session not found."));
        boolean isCounsellor = auth.getAuthorities().stream().anyMatch(a -> a.getAuthority().equals("ROLE_COUNSELLOR"));
        boolean ok = (!isCounsellor && s.getSeekerId().equals(me) && "CANCELLED".equals(r.status()))
                  || (isCounsellor && s.getCounsellorId().equals(me) && ("CONFIRMED".equals(r.status()) || "DECLINED".equals(r.status())));
        if (!ok) throw new ApiException(HttpStatus.FORBIDDEN, "You cannot make that change.");
        s.setStatus(r.status());
        return view(sessions.save(s));
    }

    private Map<String, Object> view(CareerSession s) {
        Map<String, Object> m = new LinkedHashMap<>();
        m.put("id", s.getId()); m.put("seekerId", s.getSeekerId()); m.put("counsellorId", s.getCounsellorId());
        m.put("date", s.getDate()); m.put("slot", s.getSlot()); m.put("topic", s.getTopic()); m.put("status", s.getStatus());
        m.put("counsellorName", users.findById(s.getCounsellorId()).map(AppUser::getName).orElse("Unknown"));
        m.put("seekerName", users.findById(s.getSeekerId()).map(AppUser::getName).orElse("Unknown"));
        return m;
    }
}
