package com.cement.controller;


import com.cement.model.Cement;
import com.cement.service.CementService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cements")
@CrossOrigin(origins = "*") 
public class CementController {

    @Autowired
    private CementService cementService;

    @GetMapping
    public List<Cement> getAllCements() {
        return cementService.getAllCements();
    }

    @GetMapping("/{id}")
    public Cement getCementById(@PathVariable Long id) {
        return cementService.getCementById(id);
    }

    @PostMapping
    public Cement createCement(@RequestBody Cement cement) {
        return cementService.saveCement(cement);
    }

    @PutMapping("/{id}")
    public Cement updateCement(@PathVariable Long id, @RequestBody Cement cement) {
        return cementService.updateCement(id, cement);
    }

    @DeleteMapping("/{id}")
    public void deleteCement(@PathVariable Long id) {
        cementService.deleteCement(id);
    }
}
