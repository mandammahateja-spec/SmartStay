package com.smartstay;

import org.junit.jupiter.api.Disabled;
import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;

@SpringBootTest
@ActiveProfiles("test")
@Disabled("Disabled until full DB and application context components are available in CI")
class SmartStayApplicationTests {

    @Test
    void contextLoads() {
        // Simple test to check if the Spring context loads successfully
    }
}
