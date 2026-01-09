package com.sravs.employee_registration.controller;

import com.sravs.employee_registration.model.Employee;
import com.sravs.employee_registration.service.EmployeeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/employees")
public class EmployeeController {

    @Autowired
    private EmployeeService employeeService;

    @GetMapping("/me")
    public ResponseEntity<Employee> getCurrentEmployee(Authentication authentication) {
        String email = authentication.getName();
        return ResponseEntity.ok(employeeService.findByEmail(email).orElseThrow());
    }
}
