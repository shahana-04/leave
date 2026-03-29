package com.example.mng.service;

import com.example.mng.model.Leave;
import com.example.mng.repository.LeaveRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class LeaveService {

    @Autowired
    private LeaveRepository leaveRepository;


    public Leave applyLeave(Leave leave){
        return leaveRepository.save(leave);
    }


    public List<Leave> getAllLeaves(){
        return leaveRepository.findAll();
    }


    public List<Leave> getPendingLeaves(){
        return leaveRepository.findByStatus("PENDING");
    }


    public Leave approveLeave(Long id){
        Leave leave = leaveRepository.findById(id).orElse(null);
        leave.setStatus("APPROVED");
        return leaveRepository.save(leave);
    }


    public Leave rejectLeave(Long id){
        Leave leave = leaveRepository.findById(id).orElse(null);
        leave.setStatus("REJECTED");
        return leaveRepository.save(leave);
    }


    public List<Leave> getEmployeeLeaves(String name){
        return leaveRepository.findByEmployeeName(name);
    }

}