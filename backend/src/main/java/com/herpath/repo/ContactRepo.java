package com.herpath.repo;

import com.herpath.model.ContactMessage;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ContactRepo extends JpaRepository<ContactMessage, Long> {}
