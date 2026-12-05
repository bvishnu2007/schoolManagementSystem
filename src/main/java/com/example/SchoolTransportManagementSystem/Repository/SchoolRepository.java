package com.example.SchoolTransportManagementSystem.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.SchoolTransportManagementSystem.Model.SchoolEntity;

public interface SchoolRepository extends JpaRepository<SchoolEntity,Integer>{

    
    
}
