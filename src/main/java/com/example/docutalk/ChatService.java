package com.example.docutalk;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.document.Document;
import org.springframework.ai.reader.pdf.PagePdfDocumentReader;
import org.springframework.ai.transformer.splitter.TokenTextSplitter;
import org.springframework.ai.vectorstore.SimpleVectorStore;
import org.springframework.ai.vectorstore.VectorStore;
import org.springframework.ai.embedding.EmbeddingModel;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ChatService {

    private final VectorStore vectorStore;
    private final ChatClient chatClient;

    public ChatService(EmbeddingModel embeddingModel, ChatClient.Builder chatClientBuilder) {
        this.vectorStore = new SimpleVectorStore(embeddingModel);
        this.chatClient = chatClientBuilder.build();
    }

    public String processPdf(Resource pdfResource) {
        System.out.println("--- STARTED PROCESSING PDF ---");
        PagePdfDocumentReader reader = new PagePdfDocumentReader(pdfResource);
        List<Document> documents = reader.get();
        System.out.println("1. Read PDF. Pages: " + documents.size());

        TokenTextSplitter splitter = new TokenTextSplitter();
        List<Document> chunks = splitter.apply(documents);
        System.out.println("2. Split into chunks: " + chunks.size());

        vectorStore.add(chunks);
        System.out.println("3. Added to Vector Store");
        return "Processed " + chunks.size() + " chunks of data.";
    }

    public String chat(String query) {
        System.out.println("--- STARTED CHAT ---");
        System.out.println("Query: " + query);

        // 1. Search Vector Store
        List<Document> similarDocuments = vectorStore.similaritySearch(query);
        System.out.println("1. Found similar chunks: " + similarDocuments.size());
        
        String context = similarDocuments.stream()
                .map(Document::getContent)
                .collect(Collectors.joining("\n"));

        // 2. Prepare Prompt
        String prompt = "You are a helpful assistant. Use the context below to answer the question.\n" +
                        "Context: " + context + "\n\n" +
                        "Question: " + query;
        
        System.out.println("2. Sending request to Groq...");

        // 3. Call Groq
        try {
            String response = chatClient.prompt().user(prompt).call().content();
            System.out.println("3. Groq Responded: Success");
            return response;
        } catch (Exception e) {
            System.out.println("!!! GROQ ERROR !!!");
            e.printStackTrace(); // This will print the real error in the terminal
            return "Backend Error: " + e.getMessage();
        }
    }
}