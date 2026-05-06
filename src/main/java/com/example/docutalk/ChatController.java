package com.example.docutalk;

import org.springframework.core.io.InputStreamResource;
import org.springframework.core.io.Resource;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173") // Enables React to talk to Java
public class ChatController {

    private final ChatService chatService;

    public ChatController(ChatService chatService) {
        this.chatService = chatService;
    }

    @PostMapping("/upload")
    public ResponseEntity<String> uploadPdf(@RequestParam("file") MultipartFile file) throws IOException {
        Resource resource = new InputStreamResource(file.getInputStream());
        String result = chatService.processPdf(resource);
        return ResponseEntity.ok(result);
    }

    @GetMapping("/chat")
    public ResponseEntity<String> chat(@RequestParam String query) {
        String response = chatService.chat(query);
        return ResponseEntity.ok(response);
    }
}