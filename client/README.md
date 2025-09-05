# 📚 Document Summarizer & Knowledge Manager  

A **full-stack web application** that lets users upload documents, automatically generates AI-powered summaries, and provides insights into their knowledge library.  

This project combines a **React frontend, Node.js/Express backend, MongoDB for storage, and Python NLP models** for intelligent text summarization.  

---

## 🚀 Features  

- **User Profiles & Authentication**  
   - Secure login with **HTTP-only cookies**  
   - Profiles stored in **MongoDB** for persistence  

- **Document Upload & Processing**  
   - Upload `.docx` files using **Multer** middleware in Express  
   - Parse documents with **Mammoth.js** to extract clean text  

- **AI-Powered Summarization**  
   - Python-based NLP model generates concise, human-like summaries  
   - Summaries are **stored, searchable, and linked to the user’s profile**  

- **Analytics Dashboard**  
   - 📊 **Total Documents Uploaded**  
   - 📝 **Average Summary Length**  
   - 🔍 **Most Summarized Topics**  
   - ⚡ **Searchable Summaries** (quick access to knowledge)  

- **Export & Kindle-Friendly**  
   - Summaries can be formatted for **easy export to Kindle or e-readers**  

---

## 🧠 Tech Stack  

**Frontend**: React.js (modern, responsive UI)  
**Backend**: Node.js, Express.js (REST API, file handling with Multer)  
**Database**: MongoDB (profile & summary storage)  
**AI / NLP**: Python (summarization model), Mammoth.js (DOCX → text)  
**Authentication**: Cookies (secure session handling)  

---

## 🏗️ Architecture  
***Polyglot Microservices Architecture***

1. **Frontend (React)**  
   - Handles user login/signup  
   - Uploads documents via **multipart/form-data**  
   - Displays analytics and summaries in a clean dashboard  

2. **Backend (Node.js + Express)**  
   - Middleware: **Multer** for file uploads  
   - Uses **Mammoth.js** to extract text from DOCX files  
   - Forwards text to **Python service** for AI summarization  
   - Stores results in **MongoDB**  

3. **Python Service**  
   - Processes text input from backend  
   - Generates **summaries** using NLP models  
   - Sends output back to Node.js for storage and display  

---

## 🖼️ Screenshots / Demo  



---

## 🛠️ Setup Instructions  

### 1. Clone Repository  
```bash
git clone https://github.com/yourusername/document-summarizer.git
cd document-summarizer
```

### 2. Backend Setup (Node.js + Express)  
```bash
cd server
npm install
nodemon index.js
```

### 3. Python NLP Service  
```bash
cd client
pip install -r requirements.txt
python summarizer_api.py
```

### 4. Frontend (React)  
```bash
cd client
npm install
npm run dev
```

### 5. Environment Variables  
Create a `.env` file in `server/` with:  
```
MONGO_URI=your_mongodb_uri
PORT=5000
JWT_SECRET=your_secret_key
```

---

## 🌟 Why This Project Stands Out  

- **Full-Stack Communication**: React → Node.js → Python → MongoDB  
- **Real-World Challenge**: File uploads & parsing (Multer + Mammoth)  
- **AI-Driven Insight**: NLP summaries that save time for users  
- **Scalable Design**: Clean separation of concerns across services  
- **Recruiter-Friendly**: Showcases **backend, frontend, AI, and system integration skills**  
