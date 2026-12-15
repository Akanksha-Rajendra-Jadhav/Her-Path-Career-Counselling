package com.herpath.web;

import com.herpath.model.Assessment;
import com.herpath.repo.Repos.AssessmentRepo;
import com.herpath.service.Recommender;
import jakarta.validation.constraints.NotNull;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/assessments")
@PreAuthorize("hasRole('USER')")
public class AssessmentController {
    public record AnswersReq(@NotNull List<Integer> answers) {}
    private final AssessmentRepo repo;
    public AssessmentController(AssessmentRepo repo) { this.repo = repo; }

    @PostMapping
    public Map<String, Object> submit(@RequestBody AnswersReq req, Authentication auth) {
        List<Integer> a = req.answers();
        if (a == null || a.size() != Recommender.QUESTION_COUNT || a.stream().anyMatch(v -> v == null || v < 1 || v > 5))
            throw new ApiException(HttpStatus.BAD_REQUEST, "Answer all " + Recommender.QUESTION_COUNT + " questions with a number from 1 to 5.");
        Assessment s = new Assessment();
        s.setUserId((Long) auth.getPrincipal());
        s.setAnswers(a.stream().map(String::valueOf).collect(Collectors.joining(",")));
        return view(repo.save(s));
    }

    @GetMapping("/latest")
    public Map<String, Object> latest(Authentication auth) {
        return repo.findFirstByUserIdOrderByIdDesc((Long) auth.getPrincipal()).map(this::view).orElse(null);
    }

    private Map<String, Object> view(Assessment s) {
        int[] ans = Arrays.stream(s.getAnswers().split(",")).mapToInt(Integer::parseInt).toArray();
        Map<String, Integer> scores = Recommender.score(ans);
        Map<String, Object> m = new LinkedHashMap<>();
        m.put("id", s.getId()); m.put("createdAt", s.getCreatedAt().toString());
        m.put("scores", scores); m.put("recommendations", Recommender.recommend(scores));
        return m;
    }
}
