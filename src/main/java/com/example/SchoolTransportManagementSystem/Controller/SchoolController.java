package com.example.SchoolTransportManagementSystem.Controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.example.SchoolTransportManagementSystem.Model.SchoolEntity;
import com.example.SchoolTransportManagementSystem.Service.SchoolService;
@CrossOrigin (origins="*")
@RestController
public class SchoolController {

    private final SchoolService service;

    public SchoolController(SchoolService service) {
        this.service = service;
    }

   @PostMapping("/add")
public SchoolEntity add(@RequestBody SchoolEntity school) {
    return service.addbybusid(school);
}
 @GetMapping ("/display")
 public List<SchoolEntity> display(){
return service.displaybyall();

 }
 @GetMapping ("/display/{id}")
 public SchoolEntity displayby(@PathVariable int id){
    return service.getbyid(id);
 }
 @PutMapping ("/update/{id}")
   public SchoolEntity updateemp(
                   @PathVariable int id,
    @RequestBody SchoolEntity school)
   {
    return service.updatebyid(id,school);

   }
   @DeleteMapping("/delete/{id}")
   public String deleteby(@PathVariable int id){

    try{
        service.deleteById(id);
         return "deleted succesfully";
    }catch(Exception e){
        return "error";
    }
}
}