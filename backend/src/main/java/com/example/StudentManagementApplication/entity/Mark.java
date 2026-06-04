package com.example.StudentManagementApplication.entity;
import com.example.StudentManagementApplication.entity.Mark;
import com.example.StudentManagementApplication.repository.MarkRepository;
import jakarta.persistence.*;

@Entity
@Table(name = "marks")
public class Mark {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String subject;
    private double score;

    public Mark() {
    }

    public Mark(Long id, String subject, double score) {
        this.id = id;
        this.subject = subject;
        this.score = score;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getSubject() {
        return subject;
    }

    public void setSubject(String subject) {
        this.subject = subject;
    }

    public double getScore() {
        return score;
    }

    public void setScore(double score) {
        this.score = score;
    }
}