package com.cement.repository;

import com.cement.model.Cement;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface Cementrepository extends JpaRepository<Cement, Long> {
}
