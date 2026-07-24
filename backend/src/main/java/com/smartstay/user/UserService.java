package com.smartstay.user;

import com.smartstay.security.SecurityUserDetails;
import com.smartstay.user.dto.UserDto;

public interface UserService {
    UserDto getUserById(Long id);
    UserDto getUserByEmail(String email);
    UserDto getCurrentUser(SecurityUserDetails userDetails);
}
