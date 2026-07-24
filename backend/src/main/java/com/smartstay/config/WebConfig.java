package com.smartstay.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig implements WebMvcConfigurer {

    @Value("${storage.local.upload-dir:uploads}")
    private String uploadDir;

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        // Maps URL paths ending in /uploads/** to the physical directory
        // so that the frontend can fetch image resources easily
        registry.addResourceHandler("/" + uploadDir + "/**")
                .addResourceLocations("file:./" + uploadDir + "/");
    }
}
