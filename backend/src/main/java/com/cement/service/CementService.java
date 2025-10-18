package com.cement.service;

import com.cement.model.Cement;
import java.util.List;

public interface CementService {
    List<Cement> getAllCements();
    Cement getCementById(Long id);
    Cement saveCement(Cement cement);
    Cement updateCement(Long id, Cement cement);
    void deleteCement(Long id);
}
