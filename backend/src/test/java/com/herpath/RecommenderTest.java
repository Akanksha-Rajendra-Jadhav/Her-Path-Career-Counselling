package com.herpath;

import com.herpath.service.Recommender;
import org.junit.jupiter.api.Test;
import java.util.Map;
import static org.junit.jupiter.api.Assertions.*;

class RecommenderTest {
    // Same answers used in the frontend demo test: Social + Investigative should rank Psychologist first.
    private static final int[] ANSWERS = {5, 4, 2, 5, 3, 2, 1, 4, 3, 5, 2, 3};

    @Test void scoresEachTypeFromZeroToHundred() {
        Map<String, Integer> s = Recommender.score(ANSWERS);
        assertEquals(50, s.get("R")); assertEquals(75, s.get("I")); assertEquals(38, s.get("A"));
        assertEquals(100, s.get("S")); assertEquals(38, s.get("E")); assertEquals(38, s.get("C"));
    }

    @Test void ranksPsychologistFirstWithEightyOnePercent() {
        var recs = Recommender.recommend(Recommender.score(ANSWERS));
        assertEquals("psychologist", recs.get(0).get("careerId"));
        assertEquals(81, recs.get(0).get("match"));
    }
}
