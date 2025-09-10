package com.backend.service;

import java.nio.file.Files;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;

import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import com.backend.Model.UserDetails;
import com.backend.repository.UserRepositoy;

import java.io.IOException;
import java.nio.file.Path;

import java.util.List;
import org.springframework.web.multipart.MultipartFile;
@Service
public class UserDetailService {

   private final UserRepositoy userRepositoy;
   private Path uploadDir;

   @Value("${upload.path}")
   private String uploadPath;

   public UserDetailService(UserRepositoy userRepositoy) {
       this.userRepositoy = userRepositoy;
   }

   @PostConstruct
   public void init() throws IOException {
       this.uploadDir = Paths.get(uploadPath);
       if (!Files.exists(this.uploadDir)) {
           Files.createDirectories(this.uploadDir);
       }
   }


    public UserDetails saveUserDetails(UserDetails user, MultipartFile photo) throws IOException {
        if (photo != null && !photo.isEmpty()) {
            String filename = Path.of(photo.getOriginalFilename()).getFileName().toString();
            Path targetLocation = uploadDir.resolve(filename);
            Files.copy(photo.getInputStream(), targetLocation, StandardCopyOption.REPLACE_EXISTING);
            user.setPhotoFileName(filename);
        }
        return userRepositoy.save(user);
    }

    public List<UserDetails> getAllUsers(){
        return userRepositoy.findAll();
    }

    public Path getUploadDir() {
        return uploadDir;
    }
    
}
