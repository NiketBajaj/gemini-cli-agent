# Gemini CLI Agent 🤖

A lightweight, powerful AI terminal assistant powered by Google's **Gemini 1.5 Flash**. This tool allows you to converse with an AI that can understand your codebase, execute shell commands, and help you debug or automate tasks directly from your command line.

![Gemini CLI Preview](https://via.placeholder.com/800x400?text=Gemini+CLI+Agent+Preview)

## 🚀 Features

*   **Natural Language Control**: Ask complex questions like *"List all TypeScript files and summarize what they do."*
*   **Autonomous Actions**: The agent uses Function Calling to intelligently run shell commands (`ls`, `cat`, `git`, `npm`, etc.) to gather information or perform actions.
*   **Fast & Free**: Uses the `gemini-flash-latest` model, optimized for speed and available on Google's Free Tier.
*   **Context Aware**: Maintains chat history so you can ask follow-up questions.
*   **Local & Secure**: Your API key stays on your machine. No intermediate servers.

## 📦 Installation

### 1. Clone the Repository
```bash
git clone https://github.com/NiketBajaj/gemini-cli-agent.git
cd gemini-cli-agent
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Get your API Key
You need a Google Gemini API Key. It is free for standard usage.
1.  Go to [Google AI Studio](https://aistudio.google.com/app/apikey).
2.  Click **Create API Key**.
3.  Copy the key string (starts with `AIza...`).

### 4. Configure Environment
Create a `.env` file in the project root:
```bash
cp .env.example .env
```
Then open `.env` and paste your key:
```env
GEMINI_API_KEY=AIzaSyD...
```

## 🏃‍♂️ Usage

Start the agent:
```bash
npm start
```

**Example Interactions:**
*   *"Who are you?"*
*   *"List the files in the current directory."*
*   *"Read package.json and tell me the scripts."*
*   *"Create a 'hello world' python script named test.py."*
*   *"Run the python script you just created."*

Type `exit` to quit the program.

## 🛠️ Troubleshooting

**Error: 404 Not Found (Model not supported)**
*   Ensure you are using a valid API key from a region that supports Gemini.
*   The code uses `gemini-flash-latest`. If this isn't available for you, try editing `index.ts` to use `gemini-pro`.

**Error: 429 Too Many Requests (Limit 0)**
*   This means your API key project does not have the Free Tier enabled or you are in a restricted region (e.g., EU/UK sometimes require billing setup).
*   Create a **New Project** in Google AI Studio to reset your quota settings.

## ⚠️ Safety Warning

**Power comes with responsibility.** This agent has access to your terminal via `child_process`.
*   It can read, write, and delete files if you ask it to.
*   Always review the commands it plans to execute (it prints them in yellow before running).
*   Do not give it your API keys or passwords in the chat.

## 📄 License

MIT License. Feel free to fork and modify!