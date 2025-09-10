package com.backend.controller;

import java.io.IOException;
import java.net.MalformedURLException;
import java.util.List;
import org.springframework.core.io.UrlResource;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.backend.Model.UserDetails;
import com.backend.service.UserDetailService;

import jakarta.servlet.http.HttpServletRequest;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;


@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:4200")
public class UserDetailsController {

    private final UserDetailService userDetailService;
    UserDetailsController(UserDetailService userDetailService) {
        this.userDetailService = userDetailService;
    }
    

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public UserDetails saveUserDetails(@RequestParam String name,
            @RequestParam String mobileNo,
            @RequestParam String address,
            @RequestParam List<String> skills,
            @RequestParam List<String> hobbies,
            @RequestParam(required = false) MultipartFile photo) throws Exception {
        
        UserDetails user = new UserDetails();
        user.setName(name);
        user.setMobileNo(mobileNo);
        user.setAddress(address);
        user.setSkills(skills);
        user.setHobbies(hobbies);
        
                return userDetailService.saveUserDetails(user, photo);
        
    }

    @GetMapping
    public List<UserDetails> getAllUsers(){
        return userDetailService.getAllUsers();
    }

    @GetMapping("/photo/{filename:.+}")
    public ResponseEntity<UrlResource> getPhoto(@PathVariable String filename, HttpServletRequest request) {
        try {
            java.nio.file.Path filePath = userDetailService.getUploadDir().resolve(filename).normalize();
            UrlResource resource = new UrlResource(filePath.toUri());
            if (resource.exists()) {
                String contentType = request.getServletContext().getMimeType(resource.getFile().getAbsolutePath());
                if (contentType == null) {
                    contentType = "application/octet-stream";
                }
                return ResponseEntity.ok()
                        .contentType(MediaType.parseMediaType(contentType))
                        .body(resource);
            } else {
                return ResponseEntity.status(HttpStatus.NOT_FOUND).body(null);
            }
        } catch (MalformedURLException ex) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(null);
        } catch (IOException ex) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(null);
        }
    }
    
    
}
