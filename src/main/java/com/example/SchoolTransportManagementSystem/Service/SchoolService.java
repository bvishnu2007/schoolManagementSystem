package com.example.SchoolTransportManagementSystem.Service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.SchoolTransportManagementSystem.DAo.SchoolDAO;
import com.example.SchoolTransportManagementSystem.Model.SchoolEntity;

@Service 
public class SchoolService {
    private final SchoolDAO dao;
    public SchoolService(SchoolDAO dao){
        this.dao=dao;
    }
    public SchoolEntity addbybusid(SchoolEntity school)
    {
        return dao.addSchool(school);
    }
    public List<SchoolEntity> displaybyall()
    {
        return dao.displayall();
    }
    public SchoolEntity getbyid(int id)
    {
        return dao.getby(id);
    }
    public SchoolEntity updatebyid(int id,SchoolEntity school)
{
    return dao.updateBus(id, school);
}
public void deleteById(int id){
     dao.deleteby(id);
}
}
    

