# Placement Application - Setup & Run Instructions

## ⚡ Option 1: The Easy Way (Recommended)
1. **Navigate** to this folder in File Explorer.
2. Double-click the file named **`run_application.bat`**.
   - This will automatically open two windows: one for the Backend server and one for the Frontend.
   - Wait for them to start.
3. The application should open in your browser automatically (or go to `http://localhost:3000`).

---

## 🛠️ Option 2: The Manual Way (VS Code)

### 1. Start the Backend (Server)
1. Open this project in **VS Code**.
2. Open a **New Terminal** (`Ctrl` + `Shift` + `` ` ``).
3. Type the following commands and press Enter:
   ```powershell
   cd demo
   ./mvnw spring-boot:run
   ```
   *Wait until you see "Started DemoApplication in..."*

### 2. Start the Frontend (UI)
1. Open a **Second Terminal** (click the `+` icon in the terminal panel).
2. Type the following commands and press Enter:
   ```powershell
   cd Placement-frontend/frontend
   npm start
   ```
   *This will launch the website in your browser.*

---

## 🛑 Troubleshooting
- **"mvnw is not recognized"**: Make sure you are in the `demo` folder when running the backend command.
- **"npm is not recognized"**: Ensure Node.js is installed.
- **Ports already in use**: If it says Port 8080 or 3000 is busy, close any other running terminal windows and try again.
