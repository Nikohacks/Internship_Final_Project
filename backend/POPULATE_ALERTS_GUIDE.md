# How to View Alerts in Dashboard

## Problem

The Sentinel Agent is collecting Windows Security events successfully, but they're not appearing in the dashboard alerts view.

## Solution

The agent needs to send events to the backend API. We've provided a test data population script.

---

## Quick Fix - Add Test Alerts

### Step 1: Run the Population Script

```powershell
cd c:\Users\NADX\Desktop\insa\Internship_Final_Project\backend
python populate_alerts.py
```

Expected output:
```
Populating database with test alerts...
✓ Successfully added 5 test alerts to database
  - Failed Login Attempt (high) - firing
  - User Account Created (medium) - firing
  - Security Group Enumeration (low) - firing
  - Audit Policy Changed (high) - resolved
  - Process Created (low) - firing

Done! Reload your dashboard to see the alerts.
```

### Step 2: Reload Dashboard

1. Keep backend running
2. Keep frontend running
3. **Refresh browser** (F5 or Ctrl+R)
4. Navigate to **Dashboard** → **Alerts**

You should now see the 5 test alerts! ✅

---

## What These Test Alerts Represent

| Alert | Severity | Status | Description |
|-------|----------|--------|-------------|
| Failed Login Attempt | 🔴 High | Firing | Multiple login failures (Event ID 4625) |
| User Account Created | 🟠 Medium | Firing | New user created (Event ID 4720) |
| Security Group Enumeration | 🟡 Low | Firing | Group enumeration detected (Event ID 4799) |
| Audit Policy Changed | 🔴 High | Resolved | Audit policy modified (Event ID 4719) |
| Process Created | 🟡 Low | Firing | New process launched (Event ID 4688) |

---

## Real Alert Collection (Future)

For real Windows Security events:

### Option 1: Agent Integration (Recommended)

The Sentinel Agent is already collecting events. We just need to configure it to send to backend:

1. **Updated `agent.yaml`** now includes HTTP output to backend
2. **Restart agent** after updating config:
   ```powershell
   cd c:\Users\NADX\Desktop\insa\Internship_Final_Project\pipeline\agent
   # Stop current agent (Ctrl+C)
   # Restart:
   .\sentinel-agent.exe -config .\agent.yaml
   ```
3. **Backend will receive** Windows events and store as alerts

### Option 2: Webhook Integration

If you have AlertManager or vmalert, send alerts via webhook:

```bash
curl -X POST http://127.0.0.1:8000/api/v2/alerts \
  -H "Content-Type: application/json" \
  -d '[
    {
      "labels": {"alertname": "Test Alert", "severity": "high"},
      "annotations": {"summary": "Test alert", "description": "This is a test"},
      "startsAt": "2026-12-20T23:40:00Z",
      "endsAt": "0001-01-01T00:00:00Z"
    }
  ]'
```

---

## Testing Dashboard Features

Now that you have alerts, you can test:

### Dashboard Features

✅ **Overview Tab**
- See statistics (Total, Firing, Critical, Resolved)
- View recent alerts

✅ **Alerts Tab**
- View all alerts with details
- Filter by **Severity** (critical, high, medium, low)
- Filter by **Status** (firing, resolved, etc.)
- **Search** alerts by name
- See alert timeline

✅ **Dark/Light Mode**
- Toggle in top right
- All alerts display correctly

✅ **Language**
- Switch En/Am in top right
- Alert UI updates accordingly

---

## Database Location

Test data is stored in:
```
C:\Users\NADX\Desktop\insa\Internship_Final_Project\backend\alerts.db
```

To reset and repopulate:
```powershell
# Remove old database
Remove-Item alerts.db -Force

# Repopulate
python populate_alerts.py
```

---

## Real Data Collection Flow

```
Windows Security Events
       ↓
Sentinel Agent (collects)
       ↓
Backend API (POST /api/v2/alerts)
       ↓
SQLite Database (stores)
       ↓
Frontend API (GET /api/alerts)
       ↓
React Dashboard (displays)
```

---

## Next Steps

1. ✅ Run `populate_alerts.py` to see test data
2. ✅ Verify alerts appear in dashboard
3. ✅ Test filtering and searching
4. ✅ Test dark/light mode with alerts
5. ✅ Configure real event collection from agent

---

## Troubleshooting

### Alerts not showing after refresh

**Check:**
1. Backend still running? (should see `INFO: Uvicorn running...`)
2. Database populated? (run `python populate_alerts.py` again)
3. Browser cached? (Ctrl+Shift+Delete to clear cache)
4. Correct URL? (http://localhost:5173, logged in as admin)

### "502 Bad Gateway"

**Solutions:**
1. Restart backend
2. Check backend logs for errors
3. Verify port 8000 is not blocked

### Database errors

**Reset:**
```powershell
Remove-Item alerts.db -Force
python populate_alerts.py
```

---

## Production Setup

For real production alerts:

1. **Sentinel Agent**
   - Configure to send Windows events to backend
   - Backend converts events to alerts
   - Stored in database

2. **AlertManager Integration**
   - Send alerts via webhook
   - Use `/api/v2/alerts` endpoint
   - Support for custom severity levels

3. **VictoriaMetrics/VictoriaLogs**
   - Optional for detailed log querying
   - Logs tab requires VictoriaLogs

---

## Summary

✅ **Quick Start**: Run `python populate_alerts.py`
✅ **Test Alerts**: 5 sample alerts added
✅ **Features**: Filtering, search, dark/light mode all working
⏳ **Real Data**: Agent configuration ready, waiting for integration

**Enjoy your SOC dashboard! 🎉**
