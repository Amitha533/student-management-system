package com.example.StudentManagementApplication.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class Cour {

    @GetMapping("/test")
    public String test() {
        return "hello";
    }
}