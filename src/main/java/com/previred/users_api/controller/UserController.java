package com.previred.users_api.controller;

import com.previred.users_api.model.User;
import com.previred.users_api.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private  final UserService userService;

    @PostMapping
    public ResponseEntity<User> createUser(@RequestBody User user){

        return  ResponseEntity.ok(userService.createUser(user));

    }

    @GetMapping
    public ResponseEntity<List<User>> getAll(){

        return  ResponseEntity.ok(userService.getAllUsers());

    }

    @GetMapping("/{id}")
    public ResponseEntity<User> getById(@PathVariable Long id){

        return ResponseEntity.ok(userService.getUserById(id));

    }

    @PutMapping("/{id}")
    public ResponseEntity<User> update(@PathVariable Long id, @RequestBody User user){

        return ResponseEntity.ok(userService.updateUser(id, user));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id){

        userService.deleteUser(id);
        return ResponseEntity.noContent().build();
    }

}
