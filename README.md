# DocuTalk

A RAG-based document chat application that lets you upload PDF documents and have AI-powered conversations about their content, built with Spring AI and Groq.

## Tech Stack

- **Backend:** Java 17, Spring Boot, Spring AI, Spring AI PDF Reader, Spring AI Transformers (embeddings)
- **Frontend:** React, Vite
- **AI:** Groq API (Llama 3.1 8B) + local embeddings via Transformers

## Features

- Upload PDF documents
- Ask questions about document content using RAG (Retrieval-Augmented Generation)
- Local embedding generation (no external embedding API needed)
- Real-time chat interface

## Prerequisites

- Java 17+
- Node.js 18+
- A [Groq API key](https://console.groq.com/)

## Setup

### 1. Configure API Key

Set your Groq API key as an environment variable:

```bash
# Windows
set GROQ_API_KEY=your-groq-api-key-here

# Linux/macOS
export GROQ_API_KEY=your-groq-api-key-here
```

Or update `src/main/resources/application.properties` directly (do not commit real keys).

### 2. Run the Backend

```bash
./mvnw spring-boot:run
```

The backend starts on `http://localhost:8080`.

> **Note:** First run may take a few minutes to download the local embedding model.

### 3. Run the Frontend

```bash
cd docutalk-ui
npm install
npm run dev
```

The frontend starts on `http://localhost:5173`.

## Usage

1. Open the app in your browser
2. Upload a PDF document
3. Ask questions about the document in the chat interface
4. The AI retrieves relevant sections and generates accurate answers

## Project Structure

```
docutalk/
├── src/
│   └── main/
│       ├── java/com/example/docutalk/
│       │   ├── DocutalkApplication.java
│       │   ├── ChatController.java
│       │   └── ChatService.java
│       └── resources/
│           └── application.properties
├── docutalk-ui/           # React frontend
└── pom.xml
```
