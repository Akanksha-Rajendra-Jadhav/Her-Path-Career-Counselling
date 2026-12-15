package com.herpath.service;

import java.util.*;

/** Holland (RIASEC) scoring. Mirrors frontend/src/lib/recommend.js. */
public final class Recommender {
    private Recommender() {}
    // Question i (0-based) belongs to this type. Two questions per type.
    private static final char[] TYPE_OF_QUESTION = {'R','I','A','S','E','C','R','I','A','S','E','C'};
    public static final int QUESTION_COUNT = TYPE_OF_QUESTION.length;

    private static final Map<String, String> CAREER_CODES = new LinkedHashMap<>();
    static {
        CAREER_CODES.put("software-developer", "ICR"); CAREER_CODES.put("data-scientist", "ICE");
        CAREER_CODES.put("ux-designer", "AIS");        CAREER_CODES.put("cybersecurity", "IRC");
        CAREER_CODES.put("teacher", "SAC");            CAREER_CODES.put("psychologist", "SIA");
        CAREER_CODES.put("clinician", "ISR");          CAREER_CODES.put("nurse", "SRC");
        CAREER_CODES.put("entrepreneur", "EAS");       CAREER_CODES.put("marketing", "EAS");
        CAREER_CODES.put("product-manager", "EIS");    CAREER_CODES.put("accountant", "CEI");
        CAREER_CODES.put("hr", "SEC");                 CAREER_CODES.put("lawyer", "EIC");
        CAREER_CODES.put("civil-engineer", "RIC");     CAREER_CODES.put("content-creator", "AES");
    }

    public static Map<String, Integer> score(int[] answers) {
        Map<String, Integer> raw = new LinkedHashMap<>();
        for (char t : "RIASEC".toCharArray()) raw.put(String.valueOf(t), 0);
        for (int i = 0; i < QUESTION_COUNT; i++) raw.merge(String.valueOf(TYPE_OF_QUESTION[i]), answers[i], Integer::sum);
        Map<String, Integer> scores = new LinkedHashMap<>();
        raw.forEach((k, v) -> scores.put(k, (int) Math.round(((v - 2) / 8.0) * 100)));
        return scores;
    }

    public static List<Map<String, Object>> recommend(Map<String, Integer> s) {
        List<Map<String, Object>> out = new ArrayList<>();
        CAREER_CODES.forEach((id, c) -> {
            double m = (3.0 * s.get(String.valueOf(c.charAt(0))) + 2.0 * s.get(String.valueOf(c.charAt(1))) + s.get(String.valueOf(c.charAt(2)))) / 6.0;
            Map<String, Object> r = new LinkedHashMap<>();
            r.put("careerId", id); r.put("match", (int) Math.round(m));
            out.add(r);
        });
        out.sort((a, b) -> Integer.compare((int) b.get("match"), (int) a.get("match")));
        return out;
    }
}
