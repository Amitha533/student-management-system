package com.example.StudentManagementApplication.controller;

import com.example.StudentManagementApplication.entity.Mark;
import com.example.StudentManagementApplication.service.MarkService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/marks")
@CrossOrigin(origins = "http://localhost:3000")
public class MarkController {

    @Autowired
    private MarkService markService;

    @GetMapping
    public List<Mark> getAllMarks() {
        return markService.getAllMarks();
    }

    @PostMapping
    public Mark addMark(@RequestBody Mark mark) {
        return markService.saveMark(mark);
    }

    @DeleteMapping("/{id}")
    public void deleteMark(@PathVariable Long id) {
        markService.deleteMark(id);
    }
}