# 🖊️ Writer's Assistant (Gemini 3 Hackathon)

> An agentic AI companion that helps fiction writers maintain consistency, visualize characters, and break through writer's block.

## 🚀 About The Project
This project is built for the **Google Gemini 3 Hackathon**. Unlike standard chatbots, this is a **Context-Aware System** that remembers your entire story. It uses a multi-agent architecture to act as your Editor, Illustrator, and Co-author simultaneously.

## ✨ Key Features (MVP)
* **🧠 Context Awareness:** The AI remembers details from Chapter 1 while you write Chapter 10 (via Vector Memory).
* **🎨 Character Visualization:** Generates character portraits from text descriptions using **Imagen 3**.
* **📝 The "Brutal" Editor:** A specialized agent that critiques your prose for consistency and style.
* **🎬 Scene Visualization:** Creates short video previews of your scenes using **Veo**.
* **🔀 Plot Twister:** Suggests creative directions when you are stuck.

## 🛠️ Tech Stack
* **AI:** Google Gemini 3 (Pro/Flash), Google ADK (Agent Development Kit), Imagen 3, Veo.
* **Backend:** Python (FastAPI), LangChain/Google GenAI SDK.
* **Database:** MongoDB Atlas (Data + Vector Search).
* **Frontend:** React.js, Tiptap Editor.

## 📂 Project Structure
```text
/
├── Frontend/           # React Frontend
├── Backend/            # Main API (Auth, DB, Media)
└── AI/                 # AI Agents & ADK Logic

```

## ⚡ Getting Started

### Prerequisites

* Node.js & npm
* Python 3.9+
* MongoDB Atlas Account
* Google AI Studio API Key

### 1. Backend Setup

```bash
cd Backend
# Create virtual environment
python -m venv venv # Or using conda: conda create -n venv python=3.9
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Setup Environment Variables
# Create a .env file and add:
# MONGODB_URL=...
# GEMINI_API_KEY=...

# Run Server
uvicorn main:app --reload
```

### 2. Frontend Setup

```bash
cd Frontend
npm install
npm start
```

### 3. AI Agent Setup

```bash
cd AI
# Create virtual environment (Recommended to keep separate from Core Backend)
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install Google ADK & AI dependencies
pip install -r requirements.txt

# Setup Environment Variables
# Create a .env file and add:
# GEMINI_API_KEY=... (Same key as Backend)

# Run the Agent Service
python main.py
```

## 🚧 Status

**Development Phase.** This project is currently under active construction for the Gemini 3 Hackathon (Deadline: Feb 10, 2026).
