package com.herpath.repo;

import com.herpath.model.*;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.*;

public class Repos {
    public interface UserRepo extends JpaRepository<AppUser, Long> {
        Optional<AppUser> findByEmailIgnoreCase(String email);
        boolean existsByEmailIgnoreCase(String email);
        List<AppUser> findByRole(Role role);
    }
    public interface AssessmentRepo extends JpaRepository<Assessment, Long> {
        Optional<Assessment> findFirstByUserIdOrderByIdDesc(Long userId);
    }
    public interface SessionRepo extends JpaRepository<CareerSession, Long> {
        List<CareerSession> findBySeekerIdOrderByDateAscSlotAsc(Long id);
        List<CareerSession> findByCounsellorIdOrderByDateAscSlotAsc(Long id);
        List<CareerSession> findByCounsellorIdAndDateAndStatusIn(Long id, String date, Collection<String> status);
        boolean existsByCounsellorIdAndDateAndSlotAndStatusIn(Long id, String date, String slot, Collection<String> status);
    }
    public interface EventRegRepo extends JpaRepository<EventRegistration, Long> {
        boolean existsByEventIdAndUserId(Long eventId, Long userId);
    }
}
