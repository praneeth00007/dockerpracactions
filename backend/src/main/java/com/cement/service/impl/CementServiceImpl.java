package com.cement.service.impl;


import com.cement.model.Cement;
import com.cement.repository.Cementrepository;
import com.cement.service.CementService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class CementServiceImpl implements CementService {

    @Autowired
    private Cementrepository cementRepository;

    @Override
    public List<Cement> getAllCements() {
        return cementRepository.findAll();
    }

    @Override
    public Cement getCementById(Long id) {
        return cementRepository.findById(id).orElse(null);
    }

    @Override
    public Cement saveCement(Cement cement) {
        return cementRepository.save(cement);
    }

    @Override
    public Cement updateCement(Long id, Cement updatedCement) {
        Optional<Cement> existing = cementRepository.findById(id);
        if (existing.isPresent()) {
            Cement cement = existing.get();
            cement.setBrand(updatedCement.getBrand());
            cement.setPrice(updatedCement.getPrice());
            cement.setQuantity(updatedCement.getQuantity());
            return cementRepository.save(cement);
        }
        return null;
    }

    @Override
    public void deleteCement(Long id) {
        cementRepository.deleteById(id);
    }
}
