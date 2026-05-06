import { useState, useRef, useEffect } from 'react'
import axios from 'axios'
import ReactMarkdown from 'react-markdown'
import './App.css'

function App() {
  const [file, setFile] = useState(null)
  const [uploadStatus, setUploadStatus] = useState("")
  const [query, setQuery] = useState("")
  const [messages, setMessages] = useState([
    { role: 'ai', text: "Hi! Upload a PDF document and I'll answer questions about it." }
  ])
  const [isLoading, setIsLoading] = useState(false)
  
  // Auto-scroll to bottom of chat
  const messagesEndRef = useRef(null)
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }
  useEffect(scrollToBottom, [messages])

  const handleUpload = async () => {
    if (!file) return;
    setUploadStatus("⏳ Uploading & Processing...");
    
    const formData = new FormData();
    formData.append("file", file);

    try {
      await axios.post("http://localhost:8080/api/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      setUploadStatus("✅ Success! PDF Ready.");
    } catch (error) {
      console.error(error);
      setUploadStatus("❌ Error uploading file.");
    }
  }

  const handleChat = async () => {
    if (!query.trim()) return;
    
    // Add user message
    const newMessages = [...messages, { role: 'user', text: query }];
    setMessages(newMessages);
    setQuery("");
    setIsLoading(true);

    try {
      const res = await axios.get(`http://localhost:8080/api/chat?query=${query}`);
      // Add AI response
      setMessages([...newMessages, { role: 'ai', text: res.data }]);
    } catch (error) {
      setMessages([...newMessages, { role: 'ai', text: "⚠️ Error: Could not fetch answer. Check backend logs." }]);
    }
    setIsLoading(false);
  }

  return (
    <div className="app-container">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="logo">📄 DocuTalk</div>
        <div className="upload-section">
          <p style={{marginBottom: '10px', fontSize: '0.9rem', color: '#718096'}}>1. Select Document</p>
          <div className="upload-box">
            <input 
              type="file" 
              onChange={(e) => setFile(e.target.files[0])} 
              accept=".pdf"
              style={{maxWidth: '100%'}} 
            />
          </div>
          <button className="upload-btn" onClick={handleUpload}>
            Upload PDF
          </button>
          <div className="status-msg">{uploadStatus}</div>
        </div>
        <div style={{marginTop: 'auto', fontSize: '0.8rem', color: '#a0aec0'}}>
          Powered by Spring AI & Groq
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="chat-area">
        <div className="messages-container">
          {messages.map((msg, idx) => (
            <div key={idx} className={`message ${msg.role}`}>
              <div className="bubble">
                {/* Use ReactMarkdown to render bold, lists, etc. */}
                <ReactMarkdown>{msg.text}</ReactMarkdown>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="message ai">
              <div className="bubble" style={{color: '#718096', fontStyle: 'italic'}}>
                Thinking...
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="input-area">
          <input 
            className="chat-input"
            value={query} 
            onChange={(e) => setQuery(e.target.value)} 
            placeholder="Ask a question about your document..."
            onKeyDown={(e) => e.key === 'Enter' && handleChat()}
            disabled={isLoading}
          />
          <button 
            className="send-btn" 
            onClick={handleChat}
            disabled={isLoading}
          >
            Send
          </button>
        </div>
      </div>
    </div>
  )
}

export default App