package com.smartstay;

import org.junit.jupiter.api.Test;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

public class PasswordEncoderTest {
    @Test
    void printHashes() {
        BCryptPasswordEncoder encoder = new BCryptPasswordEncoder(12);
        System.out.println("ADMIN123 HASH: " + encoder.encode("admin123"));
        System.out.println("USER123 HASH:  " + encoder.encode("user123"));
    }
}
