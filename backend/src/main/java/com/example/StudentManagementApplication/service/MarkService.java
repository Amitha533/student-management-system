package com.example.StudentManagementApplication.service;

import com.example.StudentManagementApplication.entity.Mark;
import com.example.StudentManagementApplication.repository.MarkRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MarkService {

    @Autowired
    private MarkRepository markRepository;

    public List<Mark> getAllMarks() {
        return markRepository.findAll();
    }

    public Mark saveMark(Mark mark) {
        return markRepository.save(mark);
    }

    public void deleteMark(Long id) {
        markRepository.deleteById(id);
    }
}