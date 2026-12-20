# Running the Complete Sentinel SOC Stack

This guide explains how to start all components of the Sentinel SOC dashboard.

## Prerequisites

- Node.js installed (for frontend)
- Python 3.9+ installed (for backend)
- PowerShell (Windows)
- Administrator access (for some operations)

## Setup (One-Time)

### 1. Install Frontend Dependencies

```powershell
cd c:\Users\NADX\Desktop\insa\Internship_Final_Project\frontend
npm install
```

### 2. Install Backend Dependencies

```powershell
cd c:\Users\NADX\Desktop\insa\Internship_Final_Project\backend
pip install -r requirements.txt
```

### 3. Setup VictoriaLogs (Optional but Recommended)

```powershell
cd c:\Users\NADX\Desktop\insa\Internship_Final_Project\frontend
.\setup-victorialogs.ps1
```

Refer to `VICTORIALOGS_SETUP.md` for detailed instructions.

---

## Running the Stack

Open **4 PowerShell terminals** and run these commands in order:

### Terminal 1: VictoriaLogs (Optional)

```powershell
"C:\Program Files\VictoriaLogs\start-victorialogs.bat"
```

Expected output:
```
VictoriaLogs Starting...
Data directory: C:\victorialogs-data
Web UI: http://localhost:9428
```

**Keep this running. Press Ctrl+C to stop.**

---

### Terminal 2: Sentinel Agent + Backend

```powershell
cd c:\Users\NADX\Desktop\insa\Internship_Final_Project\pipeline\agent
.\sentinel-agent.exe -config .\agent.yaml
```

Expected output:
```
2026/12/20 22:04:03 sentinel-agent starting: config=.\agent.yaml channels=system,Security interval=1s lookback=5s
INFO: Uvicorn running on http://127.0.0.1:8000 (Press CTRL+C to quit)
✅ Database initialized (alerts.db created)
```

**Keep this running. Press Ctrl+C to stop.**

---

### Terminal 3: Frontend Dev Server

```powershell
cd c:\Users\NADX\Desktop\insa\Internship_Final_Project\frontend
npm run dev
```

Expected output:
```
  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

**Keep this running. Press Ctrl+C to stop.**

---

### Terminal 4: Open Browser

```powershell
# Simply open the URL in your browser:
# http://localhost:5173
```

Or use the command:

```powershell
Start-Process "http://localhost:5173"
```

---

## Login Credentials

**Demo Accounts:**

| Role | Username | Password |
|------|----------|----------|
| Admin | `admin` | `admin123` |
| User | `user` | `user123` |

---

## Dashboard Navigation

After login, you can navigate to:

1. **Dashboard (Home)**
   - Overview with stats
   - Alert summary

2. **Alerts**
   - View all security alerts
   - Filter by severity and status
   - Search alerts

3. **Logs** (Requires VictoriaLogs)
   - View system logs
   - Filter by time range and level
   - Analyze log trends

4. **Analytics** (Requires Alerts)
   - View alert trends
   - Analyze threat patterns

---

## Troubleshooting

### Frontend shows "502 Bad Gateway"

**Problem:** Backend is not responding

**Solution:**
1. Check if Terminal 2 (Backend) is running
2. Verify backend is on `http://127.0.0.1:8000`
3. Check for Python errors in Terminal 2

---

### Logs page shows error message

**Problem:** VictoriaLogs is not running

**Solutions:**
- Alerts still work without VictoriaLogs
- To enable logs, run Terminal 1 (VictoriaLogs)
- Refer to `VICTORIALOGS_SETUP.md`

---

### Port already in use

**Problem:** Port 5173, 8000, or 9428 is already in use

**Solutions:**

Port 5173 (Frontend):
```powershell
npm run dev -- --port 5174
```

Port 8000 (Backend):
```powershell
# Edit backend/main.py and change uvicorn port
```

Port 9428 (VictoriaLogs):
```powershell
.\victoria-logs-windows-amd64.exe -storageDataPath="C:\victorialogs-data" -httpListenAddr=":9429"
```

Then update environment variable:
```powershell
$env:VICTORIA_LOGS_URL = "http://localhost:9429"
```

---

## Development Tips

### Hot Reload

- **Frontend**: Changes in `frontend/src` auto-reload
- **Backend**: Changes in `backend/` need manual restart

### Database Reset

To clear all alerts:

```powershell
Remove-Item -Path "backend/alerts.db" -Force
# Then restart backend in Terminal 2
```

### View Backend Logs

Check Terminal 2 for real-time logs and errors

### Browser DevTools

Press `F12` in browser to view:
- Console for JavaScript errors
- Network tab to see API calls
- Application tab to check theme/language settings

---

## Stopping Everything

Press `Ctrl+C` in each terminal:

1. Terminal 1: VictoriaLogs stops
2. Terminal 2: Backend + Agent stop
3. Terminal 3: Frontend dev server stops
4. Terminal 4: Browser (just close it)

---

## Next Steps

After running successfully:

1. ✅ Verify backend is collecting alerts
2. ✅ Check Dashboard → Alerts for Windows security events
3. ✅ Test dark/light mode toggle
4. ✅ Switch language (En/Am)
5. ✅ Login/Logout
6. ✅ Explore all pages

## Support

For issues, check:
- Terminal output for error messages
- Browser DevTools (F12) for client-side errors
- Backend logs (Terminal 2) for server errors
- Each component's README for detailed docs

Enjoy your Sentinel SOC dashboard! 🎉
