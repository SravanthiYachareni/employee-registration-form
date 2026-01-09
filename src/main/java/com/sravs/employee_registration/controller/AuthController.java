package com.sravs.employee_registration.controller;

import com.sravs.employee_registration.model.Employee;
import com.sravs.employee_registration.service.EmployeeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private EmployeeService employeeService;

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody Employee employee) {
        try {
            Employee savedEmployee = employeeService.registerEmployee(employee);
            return ResponseEntity.ok(savedEmployee);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping("/login")
    public ResponseEntity<?> login(Authentication authentication) {
        // If execution reaches here, Basic Auth was successful
        // Return user details
        String email = authentication.getName();
        return ResponseEntity.ok(employeeService.findByEmail(email).orElseThrow());
    }
}
