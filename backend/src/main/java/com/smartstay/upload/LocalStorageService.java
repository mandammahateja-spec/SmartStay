package com.smartstay.upload;

import com.smartstay.common.exception.SmartStayException;
import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@Profile("!cloudinary")
public class LocalStorageService implements StorageService {

    @Value("${storage.local.upload-dir:uploads}")
    private String uploadDir;

    private Path rootLocation;

    // Ensure the upload directory is ready before the service handles requests
    @PostConstruct
    public void init() {
        try {
            this.rootLocation = Paths.get(uploadDir);
            Files.createDirectories(rootLocation);
        } catch (IOException e) {
            throw new SmartStayException("Could not initialize storage location");
        }
    }

    @Override
    public String upload(MultipartFile file) {
        try {
            if (file.isEmpty()) {
                throw new SmartStayException("Failed to store empty file.");
            }

            String originalFilename = file.getOriginalFilename();
            String extension = "";
            if (originalFilename != null && originalFilename.contains(".")) {
                extension = originalFilename.substring(originalFilename.lastIndexOf("."));
            }

            // Using UUID to prevent filename collisions
            String filename = UUID.randomUUID().toString() + extension;
            Path destinationFile = this.rootLocation.resolve(Paths.get(filename))
                    .normalize().toAbsolutePath();

            // Prevent path traversal vulnerabilities by enforcing storage inside the root directory
            if (!destinationFile.getParent().equals(this.rootLocation.toAbsolutePath())) {
                throw new SmartStayException("Cannot store file outside current directory.");
            }

            file.transferTo(destinationFile);
            return "/" + uploadDir + "/" + filename;
        } catch (IOException e) {
            throw new SmartStayException("Failed to store file.", e);
        }
    }

    @Override
    public List<String> uploadMultiple(List<MultipartFile> files) {
        return files.stream().map(this::upload).collect(Collectors.toList());
    }

    @Override
    public void delete(String fileUrl) {
        try {
            String filename = fileUrl.substring(fileUrl.lastIndexOf("/") + 1);
            Path file = rootLocation.resolve(filename);
            Files.deleteIfExists(file);
        } catch (IOException e) {
            throw new SmartStayException("Failed to delete file.", e);
        }
    }
}
