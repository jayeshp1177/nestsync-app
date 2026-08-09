package com.nestsync.backend.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:3000") // Matches your React port
public class InviteController {

    @Autowired
    private JavaMailSender mailSender;

    @PostMapping("/invite")
    public String sendInvitation(@RequestBody Map<String, String> payload) {
        String recipientEmail = payload.get("email");

        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(recipientEmail);
        message.setSubject("You've been invited to join NestSync!");
        message.setText("Hello! \n\nYou have been invited to join a household on NestSync. " +
                        "Click here to create your account and join your roommates: http://localhost:3000/signup \n\n" +
                        "Welcome to the easiest way to manage your shared apartment!");

        mailSender.send(message);
        return "Invite sent successfully!";
    }
}