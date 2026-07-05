# 🗓️ Premium Notion Month Tracker & Companion Dashboard

This workspace contains both a **customizable Notion page template** and a **companion Web Dashboard** that syncs to your browser's local storage. Together, they give you the ultimate tracking productivity system with interactive checkpoints, expense logging, consistency graphs, and daily performance trends.

---

## 📂 Included Files
- **[Month_Tracker_Notion_Template.md](file:///c:/Users/BHARGAV%20SAI/OneDrive/Documents/website%202.0/notion/Month_Tracker_Notion_Template.md)**: The updated Notion template markdown.
- **[index.html](file:///c:/Users/BHARGAV%20SAI/OneDrive/Documents/website%202.0/notion/index.html)**: The companion web application structure.
- **[style.css](file:///c:/Users/BHARGAV%20SAI/OneDrive/Documents/website%202.0/notion/style.css)**: Glassmorphic styling rules, custom ranges, checkboxes, tables, and grids.
- **[app.js](file:///c:/Users/BHARGAV%20SAI/OneDrive/Documents/website%202.0/notion/app.js)**: Logic for calculating habit scores, graph generation (using Chart.js), tasks, and local storage data persistence.

---

## 🛠️ Step 1: Setting up the Notion Template

1. Open **[Month_Tracker_Notion_Template.md](file:///c:/Users/BHARGAV%20SAI/OneDrive/Documents/website%202.0/notion/Month_Tracker_Notion_Template.md)**.
2. Select all text and **Copy** (`Ctrl+C` or `Cmd+C`).
3. Create a blank page in Notion and **Paste** (`Ctrl+V` or `Cmd+V`).
4. Notion will automatically convert headers, checklists, and code blocks:
   - **Mermaid Charts**: Click on **"Edit Code"** inside the code blocks in Notion. Changing the values in the `bar [...]` or `line [...]` arrays will instantly update the graph on your Notion page!
   - **Daily Mood & Habits Table**: Hover over the table, click the `⋮⋮` handle on the left of the table block, and select **"Turn into database"** to get a fully searchable, sortable database.

---

## ⚡ Step 2: Running the Companion Web Dashboard

If you want an automated interactive tracker (with real-time graphs and state savings):
1. Locate the file **[index.html](file:///c:/Users/BHARGAV%20SAI/OneDrive/Documents/website%202.0/notion/index.html)** in your folder.
2. Double-click it to open it in your web browser.
3. **Features:**
   - **Daily Info & Habits**: Select the current day of the month using the dropdown. You can toggle checkboxes for habits, select your mood, and use the efficiency slider to calculate your **Mental Strength Index** live! Click **Save Daily Log** to save the values for that specific date.
   - **Daily Works / Checkpoints**: Daily works are date-specific! When you select "Day 5", you manage tasks only for Day 5. Changing the day shows a fresh list for that day, helping you plan without clutter.
   - **Expense Tracker**: Add transactions with specific dates. Toggling the checkbox marks them as cleared, and the dashboard dynamically filters and computes the current month's budget.
   - **Monthly Archives & History**: Scroll to the bottom to see past month summary data! The app groups all logs by month. We pre-loaded mock data for **June 2026** so you can immediately select it in the archive dropdown and see historical consistency and efficiency graphs display.
   - **Persistence**: All data is stored in your browser's `localStorage` and will load automatically when you open the file.

---

## 🔗 Step 3: Embedding the Web Dashboard in Notion

You can embed this dashboard directly inside your Notion page so they are side-by-side!

### Option A: Local Server (Simple & Offline)
1. Run a local web server in this directory. If you use VS Code, install the **Live Server** extension and click **Go Live**.
2. Copy the URL (usually `http://127.0.0.1:5500/index.html`).
3. In Notion, type `/embed`, paste the local URL, and click **Embed Link**.
4. Resize the embed block to fit your layout.

### Option B: Free Hosting (Global Access)
1. Publish this folder to a free static host like **GitHub Pages**, **Vercel**, or **Netlify**.
2. Copy your public dashboard URL.
3. In Notion, type `/embed`, paste your public URL, and click **Embed Link**. Now you can access it and edit it from any device (phone, laptop) inside Notion!
