package com.example.demo.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HelloController {

	@GetMapping(value = "/helloMessage")
	
	public String helloFunction() {
		return "Hello Message From hello Function";
	}
}
