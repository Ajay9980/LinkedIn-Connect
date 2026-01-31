# LinkedIn Auto Connect Script (JavaScript)

A **browser-based JavaScript automation script** that helps automate LinkedIn connection requests by interacting directly with the LinkedIn UI.

This script runs **inside the browser console** and does not require any external tools, libraries, or extensions.

---

## 🚀 Features

- ✅ Automatically clicks **Connect** buttons
- 🔄 Clicks **Load more** when available
- 🖱️ Smooth scrolling (human-like behavior)
- ⏱️ Built-in delays to reduce detection risk
- 🛑 Manual stop command supported
- ⚙️ No setup, no Node.js, no extensions

---

## 📁 Project Structure

linkedin-auto-connect/
│
├── autoConnect.js
├── config.yaml
└── README.md


---

## 🛠️ How to Use

### 1️⃣ Open LinkedIn
Go to:
https://www.linkedin.com/mynetwork/grow/


Make sure:
- You are **logged in manually**
- The **People you may know** section is visible

---

### 2️⃣ Open Developer Tools
Open DevTools using any method:
- Right-click → **Inspect**
- Press **F12**
- Press **Ctrl + Shift + I**

Then switch to the **Console** tab.

---

### 3️⃣ Paste the Script
1. Open `autoConnect.js`
2. Copy the **entire code**
3. Paste it into the **Console**
4. If Chrome shows a paste warning:
   - Type `allow pasting`
   - Press **Enter**
5. Paste the script again
6. Press **Enter**

The script will start automatically.

---

## 🛑 How to Stop the Script

### ✅ Manual Stop (Recommended)
In the Console, type:

```js
stopAutoConnect()
✅ Immediate Stop
Refresh the page (F5 / Ctrl + R)

Or close the browser tab

⚠️ Rules & Restrictions (IMPORTANT)
LinkedIn monitors automated activity.

🚫 Do NOT:
Send more than 30–40 connection requests per day

Run the script multiple times in one session

Automate login

Leave the script running unattended

Ignore LinkedIn warnings or popups

✅ Recommended Usage:
Run once per day

Keep browser window active

Stop immediately if “Add a note?” popup appears

Refresh the page after completion

Failure to follow these rules may lead to account restrictions.

🧠 How the Script Works (High Level)
Finds buttons with text “Connect”

Scrolls them into view

Simulates hover before clicking

Detects and clicks Load more

Scrolls the page if Load more is not found

Repeats for a limited number of rounds

Allows manual interruption at any time

❗ Limitations
Script may break if LinkedIn changes UI

Not designed for mobile browsers

Not guaranteed to avoid detection if abused

Stops if unexpected popups appear

📜 Disclaimer
This project is provided for educational purposes only.

The author is not responsible for:

Account warnings

Restrictions

Suspensions

Violations of LinkedIn’s Terms of Service

Use responsibly and at your own risk.

⭐ Notes
Best used occasionally
Avoid automation abuse