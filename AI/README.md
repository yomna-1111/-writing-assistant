# Writing Assistant AI Agent

A simple AI assistant agent built with the **Google ADK (Agent Development Kit)** using `gemini-2.5-flash` as the underlying model.

---

## Prerequisites

- Python 3.10 or higher
- [Conda](https://docs.conda.io/en/latest/miniconda.html) (recommended)
- A valid Google API key

---

## Setup Instructions

### 1. Create a Conda Environment (Recommended)

> **Why Conda?** Conda provides better dependency management, handles non-Python packages seamlessly, and avoids common issues with `venv` on Windows.

```bash
# Create a new conda environment
conda create -n writing-assistant python=3.11 -y

# Activate the environment
conda activate writing-assistant
```

### 2. Install Dependencies

```bash
pip install -r requirements.txt
```

### 3. Configure Environment Variables

Create a `.env` file inside the `team_leader_agent/` directory (if not already present) with your Google API key:

```env
GOOGLE_API_KEY=your_google_api_key_here
```

---

## Running the Agent

### Option 1: Run in Terminal (CLI Mode)

Use the ADK CLI to run the agent in your terminal:

```bash
adk run team_leader_agent
```

This will start an interactive session where you can chat with the agent directly in your terminal.

---

### Option 2: Run in Web Browser (Web UI Mode)

Launch the agent with the built-in web interface:

```bash
adk web team_leader_agent
```

Then open your browser and navigate to:  
**[http://localhost:8000](http://localhost:8000)**

This provides a chat-like web interface to interact with the agent.

---

## Project Structure

```
AI/
├── main.py                  # Entry point (optional)
├── requirements.txt         # Python dependencies
├── README.md                # This file
└── team_leader_agent/       # Agent module
    ├── __init__.py
    ├── agent.py             # Agent definition
    └── .env                 # API keys (not committed)
```

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| `adk` command not found | Ensure `google-adk` is installed: `pip install google-adk` |
| API key errors | Verify your `.env` file is in `team_leader_agent/` with a valid key |
| Port 8000 in use | Kill the process using that port or use a different port with `adk web --port 8080` |

---