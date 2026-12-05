package com.example.SchoolTransportManagementSystem.DAo;

import java.util.List;

import org.springframework.stereotype.Component;
import org.springframework.web.bind.annotation.RequestBody;

import com.example.SchoolTransportManagementSystem.Model.SchoolEntity;
import com.example.SchoolTransportManagementSystem.Repository.SchoolRepository;

@Component
public class SchoolDAO {

    private final SchoolRepository repository;

    public SchoolDAO(SchoolRepository repository) {
        this.repository = repository;
    }

    public SchoolEntity addSchool(@RequestBody  SchoolEntity school) {
        return repository.save(school);
    }
    public List<SchoolEntity> displayall()
    {
        return repository.findAll();
    }
    public SchoolEntity getby(int id)
    {
        return repository.findById(id).get();
    }
    public SchoolEntity updateBus(int  id, SchoolEntity school) {

        SchoolEntity oldBus = repository.findById(id).orElseThrow();


            oldBus.setBusNumber(school.getBusNumber());
            oldBus.setRegistrationNumber(school.getRegistrationNumber());
            oldBus.setDriverName(school.getDriverName());
            oldBus.setDriverPhone(school.getDriverPhone());
            oldBus.setRouteName(school.getRouteName());
            oldBus.setSeatingCapacity(school.getSeatingCapacity());
            oldBus.setFuelType(school.getFuelType());
            oldBus.setBusStatus(school.getBusStatus());

            return repository.save(oldBus);
        }
         public void deleteby(int id)
    {
        repository.deleteById(id);
    }
}