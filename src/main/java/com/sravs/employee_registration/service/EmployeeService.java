package com.sravs.employee_registration.service;

import com.sravs.employee_registration.model.Employee;
import com.sravs.employee_registration.repository.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class EmployeeService {

    @Autowired
    private EmployeeRepository employeeRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public Employee registerEmployee(Employee employee) {
        if (employeeRepository.findByEmail(employee.getEmail()).isPresent()) {
            throw new RuntimeException("Email already exists");
        }
        employee.setPassword(passwordEncoder.encode(employee.getPassword()));
        // Default role if not provided
        if (employee.getRole() == null || employee.getRole().isEmpty()) {
            employee.setRole("USER");
        }
        return employeeRepository.save(employee);
    }

    public Optional<Employee> findByEmail(String email) {
        return employeeRepository.findByEmail(email);
    }
}
