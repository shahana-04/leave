package com.example.mng.controller;

import com.example.mng.model.Leave;
import com.example.mng.service.LeaveService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@CrossOrigin("*")
@RequestMapping("/api/leave")
public class LeaveController {

    @Autowired
    private LeaveService leaveService;


    @PostMapping("/apply")
    public Leave apply(@RequestBody Leave leave){
        return leaveService.applyLeave(leave);
    }


    @GetMapping("/all")
    public List<Leave> all(){
        return leaveService.getAllLeaves();
    }


    @GetMapping("/pending")
    public List<Leave> pending(){
        return leaveService.getPendingLeaves();
    }


    @PutMapping("/approve/{id}")
    public Leave approve(@PathVariable Long id){
        return leaveService.approveLeave(id);
    }


    @PutMapping("/reject/{id}")
    public Leave reject(@PathVariable Long id){
        return leaveService.rejectLeave(id);
    }


    @GetMapping("/balance/{name}")
    public Map<String,Integer> balance(@PathVariable String name){

        List<Leave> list = leaveService.getEmployeeLeaves(name);

        int total = 20;
        int used = list.size();
        int remaining = total - used;

        Map<String,Integer> map = new HashMap<>();

        map.put("total",total);
        map.put("used",used);
        map.put("remaining",remaining);

        return map;
    }

}