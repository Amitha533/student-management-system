package com.example.StudentManagementApplication.repository;

import com.example.StudentManagementApplication.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;

public interface StudentRepository extends JpaRepository<Student, Long> {
}