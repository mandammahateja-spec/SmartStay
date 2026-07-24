package com.smartstay.upload;

import com.smartstay.common.ApiResponse;
import com.smartstay.common.exception.SmartStayException;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Set;

@RestController
@RequestMapping("/api/upload")
@Tag(name = "File Upload")
public class UploadController {

    private static final Set<String> ALLOWED_EXTENSIONS = Set.of("jpg", "jpeg", "png", "webp");
    private static final int MAX_FILES = 10;
    
    private final StorageService storageService;

    public UploadController(StorageService storageService) {
        this.storageService = storageService;
    }

    @PostMapping("/images")
    @PreAuthorize("hasRole('ADMIN')")
    public ApiResponse<List<String>> uploadImages(@RequestParam("files") List<MultipartFile> files) {
        // Enforce maximum file count to avoid abusive uploads
        if (files.size() > MAX_FILES) {
            throw new SmartStayException("Cannot upload more than " + MAX_FILES + " files at once.");
        }
        
        for (MultipartFile file : files) {
            String originalFilename = file.getOriginalFilename();
            if (originalFilename == null) {
                throw new SmartStayException("Invalid file name.");
            }
            String extension = originalFilename.substring(originalFilename.lastIndexOf(".") + 1).toLowerCase();
            if (!ALLOWED_EXTENSIONS.contains(extension)) {
                throw new SmartStayException("Invalid file type: " + extension + ". Allowed types: jpg, jpeg, png, webp.");
            }
        }

        List<String> urls = storageService.uploadMultiple(files);
        return ApiResponse.success(urls);
    }
}
