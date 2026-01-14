import requests
import json
import time

# ================= CONFIGURATION =================
# 1. Go to: https://trello.com/power-ups/admin
# 2. Create New -> Generate API Key -> Generate Token
# API_KEY = "756958a8c4b0c0fd8e5b77c1866c6cef"
# TOKEN = "ATTA33d283b2c5b77338d9b0a9c50cdfb55e7e00c09fb49ab2715ece43bbb7ef44af3147920E"

BOARD_NAME = "Writer Assistant (Gemini 3 Hackathon - With Deadlines)"

# Deadlines (YYYY-MM-DD)
DATE_SPRINT_1 = "2026-01-21"
DATE_SPRINT_2 = "2026-02-01"
DATE_SPRINT_3 = "2026-02-09"

LISTS_CONFIG = {
    # ================= SPRINT 1 =================
    "Sprint 1: Setup & Core (Due Jan 21)": {
        "due_date": DATE_SPRINT_1,
        "cards": [
            {
                "name": "[Setup] Project Repo & Git",
                "desc": "1. Create GitHub Repo.\n2. Create 3 folders: `client`, `backend-core`, `backend-ai`.\n3. Add `.gitignore`.\n4. Push initial commit."
            },
            {
                "name": "[DB] MongoDB Atlas Initialization",
                "desc": "1. Create FREE Cluster on MongoDB Atlas.\n2. Create DB: `writer_assistant`.\n3. Whitelist IP: 0.0.0.0/0.\n4. Get Connection String."
            },
            {
                "name": "[DB] Create Collections & Indexes",
                "desc": "Collections:\n- `users`\n- `novels`\n- `chapters` (Fields: novel_id, content, summary)\n- `assets` (For image/video URLs)"
            },
            {
                "name": "[AI-Init] Gemini API Key (AI Studio)",
                "desc": "1. Go to aistudio.google.com\n2. Create API Key.\n3. Save in `.env` as `GEMINI_API_KEY`."
            },
            {
                "name": "[API] FastAPI Project Skeleton",
                "desc": "1. Init FastAPI app.\n2. Setup Pydantic Models.\n3. Create `database.py` for MongoDB connection."
            },
            {
                "name": "[API] Save/Load Chapter Endpoints",
                "desc": "Implement:\n- POST /chapters/ (Save text)\n- GET /chapters/{id} (Load text)"
            },
            {
                "name": "[UI] React Setup + Tiptap Editor",
                "desc": "1. `npx create-react-app`.\n2. Install `@tiptap/react`.\n3. Create basic editor page."
            },
            {
                "name": "[UI] Split Screen Layout",
                "desc": "Left (70%): Tiptap Editor.\nRight (30%): Agent Sidebar."
            }
        ]
    },

    # ================= SPRINT 2 =================
    "Sprint 2: The Brain (Due Feb 01)": {
        "due_date": DATE_SPRINT_2,
        "cards": [
            {
                "name": "[Vector] MongoDB Vector Search Index",
                "desc": "In Atlas > Search > Create Index. Define 'knnVector' with dimensions 768 (for Gemini embedding)."
            },
            {
                "name": "[Agent] Progression Agent (Summarizer)",
                "desc": "Logic: On Chapter Save -> Summarize (3 sentences) -> Generate Embedding -> Save to DB."
            },
            {
                "name": "[Agent] Team Leader (Router)",
                "desc": "System Prompt: Classify intent into [TEXT_EDIT, PLOT_HELP, IMAGE_GEN]. Return JSON."
            },
            {
                "name": "[Agent] Media Agent (Prompt Refiner)",
                "desc": "Refine user prompt (e.g., 'Sad boy' -> 'Cinematic shot, rain, tears') before sending to Imagen."
            },
            {
                "name": "[Agent] Plot Agent (Structure)",
                "desc": "Prompt: 'Analyze this outline based on the Hero's Journey.'"
            },
            {
                "name": "[Agent] Editor Persona (Prompt)",
                "desc": "Prompt: 'You are a ruthless editor. Find 3 weak adjectives. Output JSON.'"
            },
            {
                "name": "[UI] Recommendation Cards",
                "desc": "UI Component to show 3 plot options. Click to insert into text."
            },
            {
                "name": "[UI] Media Gallery Component",
                "desc": "Grid view to display generated characters."
            }
        ]
    },

    # ================= SPRINT 3 =================
    "Sprint 3: Polish & Deploy (Due Feb 09)": {
        "due_date": DATE_SPRINT_3,
        "cards": [
            {
                "name": "[Deploy] Dockerfile for Backend",
                "desc": "Create Dockerfile for Cloud Run deployment."
            },
            {
                "name": "[Perf] Latency Optimization",
                "desc": "Ensure agents respond in under 5 seconds."
            },
            {
                "name": "[Demo] Recording",
                "desc": "Record 3-minute video: Writing -> AI Help -> Image Gen."
            }
        ]
    }
}

# ================= LOGIC =================

BASE_URL = "https://api.trello.com/1"

def create_board(name):
    url = f"{BASE_URL}/boards/"
    query = { 'name': name, 'key': API_KEY, 'token': TOKEN, 'defaultLists': 'false' }
    resp = requests.post(url, params=query)
    return resp.json()['id'] if resp.status_code == 200 else None

def create_list(board_id, name, pos):
    url = f"{BASE_URL}/boards/{board_id}/lists"
    query = { 'name': name, 'pos': pos, 'key': API_KEY, 'token': TOKEN }
    resp = requests.post(url, params=query)
    return resp.json()['id'] if resp.status_code == 200 else None

def create_card(list_id, card_data, due_date):
    url = f"{BASE_URL}/cards"
    query = {
        'idList': list_id,
        'name': card_data['name'],
        'desc': card_data.get('desc', ''),
        'due': due_date,  # <--- THIS ADDS THE DEADLINE
        'key': API_KEY,
        'token': TOKEN
    }
    requests.post(url, params=query)
    print(f"      ├── Added: {card_data['name']} (Due: {due_date})")
    time.sleep(0.1)

def main():
    if API_KEY.startswith("PASTE"):
        print("⚠️  UPDATE YOUR KEY AND TOKEN FIRST!")
        return

    print(f"🚀 Creating Board: {BOARD_NAME}...")
    board_id = create_board(BOARD_NAME)
    
    if not board_id:
        print("❌ Failed. Check Key/Token.")
        return

    pos = 1
    for list_name, list_data in LISTS_CONFIG.items():
        print(f"  └── Creating List: {list_name}")
        list_id = create_list(board_id, list_name, pos)
        if list_id:
            for card in list_data['cards']:
                create_card(list_id, card, list_data['due_date'])
        pos += 1

    print("\n✅ Done! Trello Board created with Deadlines.")

if __name__ == "__main__":
    main()