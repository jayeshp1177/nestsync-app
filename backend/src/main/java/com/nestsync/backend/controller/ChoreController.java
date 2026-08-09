package com.nestsync.backend.controller;

import com.nestsync.backend.model.Chore;
import com.nestsync.backend.repository.ChoreRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/chores")
@CrossOrigin(origins = "*")
public class ChoreController {

    @Autowired
    private ChoreRepository choreRepository;

    @GetMapping
    public List<Chore> getAllChores() {
        return choreRepository.findAll();
    }

    @PostMapping
    public Chore createChore(@RequestBody Chore chore) {
        return choreRepository.save(chore);
    }

    // This lets us drag-and-drop chores into different columns
    @PutMapping("/{id}")
    public Chore updateChoreStatus(@PathVariable Long id, @RequestBody Chore updatedChore) {
        return choreRepository.findById(id).map(chore -> {
            chore.setStatus(updatedChore.getStatus());
            return choreRepository.save(chore);
        }).orElseThrow(() -> new RuntimeException("Chore not found"));
    }

    @DeleteMapping("/{id}")
    public void deleteChore(@PathVariable Long id) {
        choreRepository.deleteById(id);
    }
}