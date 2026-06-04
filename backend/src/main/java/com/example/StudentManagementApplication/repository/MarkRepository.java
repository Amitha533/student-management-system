package com.example.StudentManagementApplication.repository;

import com.example.StudentManagementApplication.entity.Mark;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MarkRepository extends JpaRepository<Mark, Long> {
}