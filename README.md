# MicroLend Ledger - Demo Prototype

A static, dependency-free demo of the Microfinance Cooperative Loan Management System prototype: login with role selection, member registration (KYC), and the admin dashboard.

## Files

- `index.html` - page structure (all three screens)
- `style.css` - dark navy/green theme
- `script.js` - view switching, role selection, form interactions

No build step, no npm install, no backend. It is plain HTML/CSS/JS.

## How to run it in VS Code

**Option A - Live Server extension (recommended)**
1. Open this folder in VS Code (`File > Open Folder...`).
2. Install the "Live Server" extension by Ritwick Dey, if you don't already have it (Extensions panel, search "Live Server").
3. Right-click `index.html` in the file explorer and choose "Open with Live Server".
4. It opens in your browser at `http://127.0.0.1:5500` and reloads automatically when you edit a file.

**Option B - no extension needed**
1. Open this folder in VS Code.
2. Open a terminal (`Terminal > New Terminal`).
3. Run: `python3 -m http.server 5500`
4. Open `http://localhost:5500` in your browser.

**Option C - simplest**
Just double-click `index.html` in your file explorer to open it directly in a browser. Everything works except Live Server's auto-reload.

## What works in the demo

- Click a role card (Sarah Jenkins / David Kojo / Grace Omowunmi) on the login screen, then "Validate Ledger Session" to enter the app as that role.
- Sidebar "Dashboard" and "Member Registration" switch between the two built screens.
- "Member Directory", "Savings & Deposits", and "Loan Application" show a toast noting they are planned but not yet built.
- "Demonstrate Roles" cycles the sidebar profile through all three roles without logging out.
- The registration form's gender buttons and submit action work (submit shows a confirmation toast and clears the form - no data is actually saved, since this is a front-end-only prototype).
- "Log Out System" returns to the login screen.
