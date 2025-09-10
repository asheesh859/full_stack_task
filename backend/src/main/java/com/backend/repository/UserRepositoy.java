package com.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.backend.Model.UserDetails;

@Repository
public interface UserRepositoy extends JpaRepository<UserDetails, Long> {


}
