package com.project.QuickServe.Systen.Service;


import com.project.QuickServe.Systen.Models.User;
import com.project.QuickServe.Systen.Repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;
import org.springframework.stereotype.Service;

@Service
public class UserService {
    @Autowired
    UserRepository userRepository;
    public User createUser(User user){
        return userRepository.save(user);
    }
}
