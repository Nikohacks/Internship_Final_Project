# Troubleshooting Guide

This comprehensive guide helps resolve common issues with the Security Event Monitoring System.

## 🔍 Quick Diagnostics

### Check All Services Status

```powershell
# Check Backend
Invoke-RestMethod http://localhost:8000/health

# Check Frontend
# Open browser: http://localhost:3000

# Check VictoriaLogs
Invoke-RestMethod http://localhost:9428/metrics

# Check VMAlert
Invoke-RestMethod http://localhost:8880/metrics

# Check Fluentd
netstat -ano | findstr :22424
```

### Check Logs

```powershell
# Docker containers
docker-compose logs fluentd
docker-compose logs victorialogs
docker-compose logs vmalert

# Backend (console output)
# Frontend (browser console F12)
# Agent (PowerShell console)
```

---

## 🐛 Common Issues

### Issue: Agent Won't Start

#### Symptom
```
Access is denied
```

**Cause**: Not running as Administrator

**Solution**:
1. Close PowerShell
2. Right-click PowerShell → "Run as Administrator"
3. Navigate to agent directory
4. Run agent again

---

#### Symptom
```
sentinel-agent.exe : The term 'sentinel-agent.exe' is not recognized
```

**Cause**: Binary doesn't exist or wrong directory

**Solution**:
```powershell
# Check if binary exists
Test-Path .\sentinel-agent.exe

# If not, build it
cd agent_source_code
go build -trimpath -ldflags="-s -w" -o ..\sentinel-agent.exe .
cd ..
```

---

#### Symptom
```
Failed to connect to 127.0.0.1:22424
```

**Cause**: Fluentd not running

**Solution**:
```powershell
# Check if Fluentd is listening
netstat -ano | findstr :22424

# If not, start Fluentd
docker-compose up -d fluentd

# Wait and retry
Start-Sleep -Seconds 5
```

---

### Issue: Backend Won't Start

#### Symptom
```
ModuleNotFoundError: No module named 'fastapi'
```

**Cause**: Virtual environment not activated or dependencies not installed

**Solution**:
```powershell
cd backend

# Activate venv
.\.venv\Scripts\Activate.ps1

# Reinstall dependencies
pip install -r requirements.txt
```

---

#### Symptom
```
Address already in use
```

**Cause**: Port 8000 already occupied

**Solution**:
```powershell
# Find process using port 8000
netstat -ano | findstr :8000

# Kill the process (replace PID)
taskkill /F /PID <PID>

# Or use different port
uvicorn main:app --host 0.0.0.0 --port 8001
```

---

#### Symptom
```
sqlalchemy.exc.OperationalError: unable to open database file
```

**Cause**: Permission issues or corrupted database

**Solution**:
```powershell
cd backend

# Backup existing database (if needed)
Copy-Item alerts.db alerts.db.backup

# Delete and recreate
Remove-Item alerts.db

# Restart backend (will recreate DB)
uvicorn main:app --reload
```

---

### Issue: Frontend Won't Start

#### Symptom
```
npm ERR! Cannot find module
```

**Cause**: Dependencies not installed

**Solution**:
```powershell
cd frontend

# Delete and reinstall
Remove-Item -Recurse node_modules
Remove-Item package-lock.json
npm install
```

---

#### Symptom
```
Port 5173 is already in use
```

**Cause**: Another Vite instance running

**Solution**:
```powershell
# Find and kill process
netstat -ano | findstr :5173
taskkill /F /PID <PID>

# Or specify different port
npm run dev -- --port 3001
```

---

#### Symptom
```
Failed to fetch alerts
```

**Cause**: Backend not running or CORS issue

**Solution**:
1. Check backend is running: `Invoke-RestMethod http://localhost:8000/health`
2. Check CORS settings in `backend/main.py`:
   ```python
   allow_origins=["http://localhost:3000", "http://localhost:5173"]
   ```
3. Check API_BASE_URL in `frontend/src/api.js`

---

### Issue: Docker Containers Won't Start

#### Symptom
```
docker: command not found
```

**Cause**: Docker not installed

**Solution**:
1. Install Docker Desktop for Windows
2. Start Docker Desktop
3. Retry: `docker-compose up -d`

---

#### Symptom
```
Cannot connect to the Docker daemon
```

**Cause**: Docker Desktop not running

**Solution**:
1. Start Docker Desktop application
2. Wait for it to fully start (green icon in system tray)
3. Retry: `docker-compose up -d`

---

#### Symptom
```
Error response from daemon: Conflict. The container name "/fluentd" is already in use
```

**Cause**: Containers already exist

**Solution**:
```powershell
# Stop and remove existing containers
docker-compose down

# Start fresh
docker-compose up -d
```

---

### Issue: No Alerts Generated

#### Symptom
No alerts appear in dashboard despite agent running

**Causes & Solutions**:

1. **Events not reaching VictoriaLogs**
   ```powershell
   # Check if logs are stored
   curl "http://localhost:9428/select/logsql/query?query=* | limit 10"
   ```
   
   If empty:
   - Check Fluentd is receiving events
   - Check Fluentd output configuration
   - Check VictoriaLogs container logs

2. **VMAlert not evaluating rules**
   ```powershell
   # Check VMAlert is running
   docker-compose ps vmalert
   
   # Check VMAlert logs
   docker-compose logs vmalert
   ```
   
   If errors:
   - Verify rules syntax in `configs/vmalert-rules/alerts.yml`
   - Check datasource URL is correct
   - Increase evaluation interval for testing

3. **Webhook not reaching backend**
   ```powershell
   # Check backend logs for webhook activity
   # Should see: "📨 Received X alert(s) from vmalert"
   ```
   
   If not:
   - Check VMAlert notifier URL: `http://host.docker.internal:8000/api/v2/alerts`
   - Verify backend is accessible from Docker
   - Test manually:
     ```powershell
     curl -X POST http://localhost:8000/api/v2/alerts `
       -H "Content-Type: application/json" `
       -d '[{"startsAt":"2024-12-20T10:00:00Z","endsAt":"","labels":{"alertname":"test","severity":"high"},"annotations":{"summary":"Test"}}]'
     ```

4. **Rules not matching events**
   - VMAlert rules require specific event patterns
   - Check if Windows events match Sigma rule conditions
   - Test rules individually by simplifying queries

---

### Issue: High Resource Usage

#### Symptom
Agent consuming high CPU/memory

**Cause**: Too frequent polling or too many events

**Solution**:
Edit `agent.yaml`:
```yaml
input:
  interval: 5s      # Increase from 1s
  lookback: 10s     # Increase from 5s
```

---

#### Symptom
VictoriaLogs container high disk usage

**Cause**: Log retention too long

**Solution**:
Add retention policy to VictoriaLogs:
```yaml
# In docker-compose.yml
command:
  - '--storageDataPath=/victoria-logs-data'
  - '--retentionPeriod=7d'  # Keep logs for 7 days
```

---

### Issue: Network Connectivity

#### Symptom
Agent can't reach Fluentd on remote host

**Solution**:
1. Update `agent.yaml`:
   ```yaml
   host: 192.168.1.100  # Change from 127.0.0.1
   ```

2. Check firewall on Fluentd host:
   ```powershell
   # Allow port 22424
   New-NetFirewallRule -DisplayName "Fluentd" -Direction Inbound -LocalPort 22424 -Protocol TCP -Action Allow
   ```

3. Test connectivity:
   ```powershell
   Test-NetConnection -ComputerName 192.168.1.100 -Port 22424
   ```

---

#### Symptom
Frontend can't reach backend on different host

**Solution**:
1. Update `frontend/src/api.js`:
   ```javascript
   const API_BASE_URL = 'http://192.168.1.100:8000';
   ```

2. Update backend CORS:
   ```python
   allow_origins=["http://your-frontend-host:3000"]
   ```

3. Rebuild frontend:
   ```powershell
   npm run build
   ```

---

### Issue: Database Errors

#### Symptom
```
database is locked
```

**Cause**: Multiple backend instances accessing same DB

**Solution**:
```powershell
# Kill all uvicorn processes
Get-Process uvicorn | Stop-Process -Force

# Start only one instance
uvicorn main:app --reload
```

---

#### Symptom
```
no such table: alerts
```

**Cause**: Database not initialized

**Solution**:
Backend auto-initializes on startup. If not:
```powershell
cd backend
python -c "from database import init_db; init_db()"
```

---

## 🔧 Reset Everything

If all else fails, start from scratch:

```powershell
# Stop all services
docker-compose down -v

# Clean backend
cd backend
Remove-Item -Recurse .venv
Remove-Item alerts.db
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt

# Clean frontend
cd ..\frontend
Remove-Item -Recurse node_modules
npm install

# Restart Docker
cd ..
docker-compose up -d

# Wait for services
Start-Sleep -Seconds 10

# Start backend
cd backend
.\.venv\Scripts\Activate.ps1
uvicorn main:app --reload
```

---

## 📊 Diagnostic Commands

### Check Service Health
```powershell
# Health check script
$services = @{
    "Backend" = "http://localhost:8000/health"
    "VictoriaLogs" = "http://localhost:9428/metrics"
    "VMAlert" = "http://localhost:8880/metrics"
}

foreach ($service in $services.GetEnumerator()) {
    try {
        $response = Invoke-RestMethod $service.Value -TimeoutSec 5
        Write-Host "✓ $($service.Key) is UP" -ForegroundColor Green
    } catch {
        Write-Host "✗ $($service.Key) is DOWN" -ForegroundColor Red
    }
}
```

### Check Port Bindings
```powershell
Write-Host "Port Bindings:"
@(8000, 5173, 22424, 9428, 8880) | ForEach-Object {
    $port = $_
    $result = netstat -ano | Select-String ":$port "
    if ($result) {
        Write-Host "✓ Port $port is in use" -ForegroundColor Green
    } else {
        Write-Host "✗ Port $port is free" -ForegroundColor Yellow
    }
}
```

### Test Database Connection
```powershell
cd backend
python -c "from database import get_db; db = next(get_db()); print(f'DB connected. Alerts count: {db.query(Alert).count()}')"
```

### Generate Test Alert
```powershell
$alert = @{
    startsAt = (Get-Date).ToUniversalTime().ToString("yyyy-MM-ddTHH:mm:ssZ")
    endsAt = ""
    labels = @{
        alertname = "Diagnostic_Test"
        severity = "low"
    }
    annotations = @{
        summary = "Diagnostic test alert"
        description = "If you see this, webhook is working"
    }
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:8000/api/v2/alerts" `
  -Method POST `
  -Body "[$alert]" `
  -ContentType "application/json"

# Check if alert was created
Invoke-RestMethod "http://localhost:8000/api/alerts?limit=1"
```

---

## 📞 Getting Help

If issues persist:

1. **Check Logs**: Review all component logs for errors
2. **Verify Configuration**: Double-check all config files
3. **Test Individually**: Test each component separately
4. **Search Errors**: Look up specific error messages online
5. **Review Documentation**: Check official docs for each technology

### Useful Resources

- **FastAPI Docs**: https://fastapi.tiangolo.com/
- **React Docs**: https://react.dev/
- **VictoriaMetrics Docs**: https://docs.victoriametrics.com/
- **Fluentd Docs**: https://docs.fluentd.org/
- **Docker Docs**: https://docs.docker.com/

---

**Remember**: Most issues are configuration or environment-related. Take it step by step! 🔧
