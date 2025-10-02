package com.example.namo_website;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class PageController {

    @GetMapping("/")
    public String home() {
        return "index"; // Home page
    }

    @GetMapping("/products")
    public String products() {
        return "products"; // Products page
    }

    @GetMapping("/contact")
    public String contact() {
        return "contact"; // Contact page
    }
}
