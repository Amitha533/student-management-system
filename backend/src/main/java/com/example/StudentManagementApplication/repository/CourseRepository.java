package com.example.StudentManagementApplication.repository;

import com.example.StudentManagementApplication.entity.Course;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CourseRepository extends JpaRepository<Course, Long> {
}