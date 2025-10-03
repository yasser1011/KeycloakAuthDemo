package com.keycloak.demo.controller;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/demo")
public class DemoController {

    @GetMapping("/home")
    public String home(){
        return "public data from API";
    }

    @GetMapping("/user")
    @PreAuthorize("hasRole('user')")
    public String user() {
        return "Private data for authenticated users";
    }

    @GetMapping("/admin")
    @PreAuthorize("hasRole('admin')")
    public String admin() {
        return "Private data for admin users";
    }
}
