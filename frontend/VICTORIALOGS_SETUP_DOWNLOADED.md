# VictoriaLogs Setup - You Have Downloaded the Source Code

**Important:** You downloaded the **source code** (`VictoriaLogs-1.56.0.zip`), not the pre-built binary.

We need the **pre-built Windows executable** instead.

## Option 1: Download the Pre-built Binary (Recommended)

1. Go to: https://github.com/VictoriaMetrics/VictoriaLogs/releases
2. Find release `v1.56.0` (or latest)
3. Look for section "Assets" at the bottom
4. Download: `victoria-logs-windows-amd64.exe.zip` (NOT the source code)
5. Extract to: `C:\Program Files\VictoriaLogs\`

## Option 2: Build from Source (Advanced)

If you want to use the source code you already have, you need to build it:

### Prerequisites:
- Go 1.21 or later installed
- Git

### Build Steps:

1. **Install Go** (if not already installed):
   - Download from: https://golang.org/dl/
   - Install to default location

2. **Extract the downloaded ZIP:**
   ```powershell
   cd $env:USERPROFILE\Downloads
   Expand-Archive -Path VictoriaLogs-1.56.0.zip -DestinationPath .
   cd VictoriaLogs-1.56.0
   ```

3. **Build the executable:**
   ```powershell
   cd app/victoria-logs
   go build -o victoria-logs-windows-amd64.exe .
   ```

4. **Copy to Program Files:**
   ```powershell
   mkdir "C:\Program Files\VictoriaLogs" -Force
   copy victoria-logs-windows-amd64.exe "C:\Program Files\VictoriaLogs\"
   ```

5. **Create data directory:**
   ```powershell
   mkdir "C:\victorialogs-data" -Force
   ```

6. **Run:**
   ```powershell
   cd "C:\Program Files\VictoriaLogs"
   .\victoria-logs-windows-amd64.exe -storageDataPath="C:\victorialogs-data"
   ```

## Quickest Solution

1. **Download the binary directly:**
   - Visit: https://github.com/VictoriaMetrics/VictoriaLogs/releases/tag/v1.56.0
   - Scroll down to "Assets"
   - Download: `victoria-logs-windows-amd64.exe.zip`

2. **Extract:**
   ```powershell
   mkdir "C:\Program Files\VictoriaLogs" -Force
   mkdir "C:\victorialogs-data" -Force
   
   # Extract the ZIP you just downloaded
   Expand-Archive -Path $env:USERPROFILE\Downloads\victoria-logs-windows-amd64.exe.zip -DestinationPath "C:\Program Files\VictoriaLogs"
   ```

3. **Run:**
   ```powershell
   cd "C:\Program Files\VictoriaLogs"
   .\victoria-logs-windows-amd64.exe -storageDataPath="C:\victorialogs-data"
   ```

4. **Verify (in another terminal):**
   ```powershell
   curl http://localhost:9428/health
   ```

## Which Option?

- **Option 1 (Binary)** ✅ Easiest - Download pre-built, extract, run (5 minutes)
- **Option 2 (Build)** - Takes longer, requires Go installation (30+ minutes)

**Recommendation:** Use Option 1 - it's much faster.

## Next Steps

1. Download the **binary** from releases (not source code)
2. Extract to `C:\Program Files\VictoriaLogs\`
3. Run the executable
4. Verify with `curl http://localhost:9428/health`
5. Keep it running while using the dashboard

Then start the full stack:

**Terminal 1:** VictoriaLogs (keep running)
```powershell
cd "C:\Program Files\VictoriaLogs"
.\victoria-logs-windows-amd64.exe -storageDataPath="C:\victorialogs-data"
```

**Terminal 2:** Backend
```powershell
cd c:\Users\NADX\Desktop\insa\Internship_Final_Project\pipeline\agent
.\sentinel-agent.exe -config .\agent.yaml
```

**Terminal 3:** Frontend
```powershell
cd c:\Users\NADX\Desktop\insa\Internship_Final_Project\frontend
npm run dev
```

**Browser:**
```
http://localhost:5173
```

Login: `admin` / `admin123`

## Questions?

If you need help with building from source or have issues, let me know!
