package com.herpath.web;

import com.herpath.model.AppUser;
import java.util.LinkedHashMap;
import java.util.Map;

public final class Views {
    private Views() {}
    /** Public view of a user: never includes the password hash. */
    public static Map<String, Object> user(AppUser u) {
        Map<String, Object> m = new LinkedHashMap<>();
        m.put("id", u.getId()); m.put("name", u.getName()); m.put("email", u.getEmail()); m.put("role", u.getRole().name());
        if (u.getSituation() != null) m.put("situation", u.getSituation());
        if (u.getField() != null) { m.put("field", u.getField()); m.put("experience", u.getExperience()); m.put("languages", u.getLanguages()); m.put("bio", u.getBio()); }
        return m;
    }
}
