package com.smartstay.upload;

import org.springframework.web.multipart.MultipartFile;
import java.util.List;

public interface StorageService {
    String upload(MultipartFile file);
    List<String> uploadMultiple(List<MultipartFile> files);
    void delete(String fileUrl);
}
