# Sentinel Agent Setup Guide

## Overview

The Sentinel Agent is a lightweight Windows event log collector that forwards events to the centralized log pipeline. It captures Security and System events from Windows Event Logs and sends them to Fluentd for processing.

## Architecture

```
Windows Event Logs → Sentinel Agent → Fluentd → VictoriaLogs → VMAlert
```

## Prerequisites

- **Windows OS**: Windows Server 2016+ or Windows 10+
- **Administrator Privileges**: Required to access Security event logs
- **Network Access**: Agent needs connectivity to Fluentd server (default port: 22424)
- **Go 1.19+**: Required only if building from source

## Installation

### Option 1: Use Pre-built Binary

1. Navigate to the agent directory:
   ```powershell
   cd pipeline\agent
   ```

2. The pre-built binary `sentinel-agent.exe` is ready to use

### Option 2: Build from Source

1. Navigate to the agent source directory:
   ```powershell
   cd pipeline\agent\agent_source_code
   ```

2. Run the build script:
   ```powershell
   .\build.ps1
   ```

   Or build manually:
   ```powershell
   go build -trimpath -ldflags="-s -w" -o sentinel-agent.exe .
   ```

3. Copy the binary to the parent directory:
   ```powershell
   Copy-Item sentinel-agent.exe ..\
   ```

## Configuration

The agent is configured via `agent.yaml` file located in `pipeline\agent\`.

### Configuration File Structure

```yaml
service:
  flush: 1s              # How often to flush events
  log_level: info        # Logging level: debug, info, warn, error

input:
  type: winevtlog
  tag: windows.winevtlog
  channels:              # Windows Event Log channels to monitor
    - system
    - Security
  interval: 1s           # Polling interval
  lookback: 5s           # How far back to look for events
  render_event_as_text: true
  render_event_text_key: rendered_text

outputs:
  - name: terminal       # Output to console (for debugging)
    type: terminal
    enabled: true

  - name: fluentd        # Forward to Fluentd
    type: forward
    enabled: true
    host: 127.0.0.1      # Fluentd server address
    port: 22424          # Fluentd forward port
    time_as_integer: true
```

### Key Configuration Parameters

| Parameter | Description | Default |
|-----------|-------------|---------|
| `flush` | Event flush interval | 1s |
| `log_level` | Agent logging verbosity | info |
| `channels` | Windows Event Log channels | system, Security |
| `interval` | Event polling frequency | 1s |
| `host` | Fluentd server hostname/IP | 127.0.0.1 |
| `port` | Fluentd forward protocol port | 22424 |

### Modifying Configuration

1. Edit `agent.yaml` to adjust settings:
   ```powershell
   notepad pipeline\agent\agent.yaml
   ```

2. Common modifications:
   - **Add more channels**: Add additional Windows event log channels under `channels:`
     ```yaml
     channels:
       - system
       - Security
       - Application
       - Microsoft-Windows-Sysmon/Operational
     ```
   
   - **Change Fluentd server**: Update `host` if Fluentd is on a different machine
     ```yaml
     host: 192.168.1.100
     ```
   
   - **Disable console output**: Set terminal output to `false` for production
     ```yaml
     - name: terminal
       type: terminal
       enabled: false
     ```

## Running the Agent

### Manual Execution

1. Open PowerShell as Administrator:
   ```
   Right-click PowerShell → "Run as Administrator"
   ```

2. Navigate to agent directory:
   ```powershell
   cd C:\Users\NADX\Desktop\insa\Internship_Final_Project\pipeline\agent
   ```

3. Run the agent:
   ```powershell
   .\sentinel-agent.exe -config .\agent.yaml
   ```

4. You should see output like:
   ```
   INFO: Starting Sentinel Agent
   INFO: Reading configuration from agent.yaml
   INFO: Monitoring channels: [system, Security]
   INFO: Forwarding to fluentd at 127.0.0.1:22424
   ```

### Running as a Windows Service

For production deployment, run the agent as a Windows service:

1. Create a service using NSSM (Non-Sucking Service Manager):
   ```powershell
   # Download NSSM from https://nssm.cc/download
   nssm install SentinelAgent "C:\...\sentinel-agent.exe" "-config" "C:\...\agent.yaml"
   ```

2. Or use built-in `sc` command:
   ```powershell
   sc create SentinelAgent binPath= "C:\...\sentinel-agent.exe -config C:\...\agent.yaml" start= auto
   sc start SentinelAgent
   ```

## Verification

### Check Agent is Running

1. **Console Output**: If terminal output is enabled, you'll see events printed
   ```json
   {"tag":"windows.winevtlog","time":1703001234,"record":{...}}
   ```

2. **Network Connection**: Verify agent is connected to Fluentd
   ```powershell
   netstat -ano | findstr :22424
   ```

3. **Process Check**:
   ```powershell
   Get-Process sentinel-agent
   ```

### Verify Events in Pipeline

1. **Check Fluentd logs** to see incoming events
2. **Query VictoriaLogs** to verify events are stored:
   ```bash
   curl "http://localhost:9428/select/logsql/query?query=_stream:windows.winevtlog"
   ```

3. **Check Backend API** for triggered alerts

## Troubleshooting

### Agent Won't Start

**Issue**: "Access Denied" errors
- **Solution**: Run PowerShell as Administrator

**Issue**: "Cannot bind to address"
- **Solution**: Check if another instance is running or port 22424 is blocked

### No Events Being Collected

**Issue**: Agent runs but no events appear
- **Solution**: 
  1. Check Windows Event Log service is running: `Get-Service EventLog`
  2. Verify channels exist: `Get-WinEvent -ListLog Security,System`
  3. Enable debug logging: Set `log_level: debug` in `agent.yaml`

### Cannot Connect to Fluentd

**Issue**: "Connection refused" or timeout errors
- **Solution**:
  1. Verify Fluentd is running: Check if port 22424 is listening
  2. Check firewall rules
  3. Verify `host` and `port` in `agent.yaml`
  4. Test connection: `Test-NetConnection -ComputerName 127.0.0.1 -Port 22424`

### High CPU/Memory Usage

**Issue**: Agent consuming too many resources
- **Solution**:
  1. Increase `interval` (e.g., from 1s to 5s)
  2. Reduce number of monitored channels
  3. Adjust `lookback` window
  4. Set `render_event_as_text: false` to reduce processing

## Performance Tuning

### For Low-Volume Environments
```yaml
interval: 5s
lookback: 10s
flush: 5s
```

### For High-Volume Environments
```yaml
interval: 500ms
lookback: 2s
flush: 500ms
render_event_as_text: false  # Reduce processing overhead
```

## Security Considerations

1. **Administrator Privileges**: The agent requires admin rights to access Security logs
2. **Network Security**: Use TLS if forwarding over untrusted networks
3. **Configuration Protection**: Restrict access to `agent.yaml` file
4. **Audit Logging**: The agent itself generates events that can be monitored

## Monitoring the Agent

### Health Checks

Create a simple health check script:
```powershell
# check-agent.ps1
$process = Get-Process sentinel-agent -ErrorAction SilentlyContinue
if ($null -eq $process) {
    Write-Host "Agent is not running!"
    exit 1
}
Write-Host "Agent is running (PID: $($process.Id))"
exit 0
```

### Log Rotation

Agent logs to stdout/stderr. If running as a service, redirect to files and implement rotation:
```powershell
.\sentinel-agent.exe -config .\agent.yaml >> agent.log 2>&1
```

## Advanced Configuration

### Multiple Outputs

Send events to multiple destinations:
```yaml
outputs:
  - name: primary-fluentd
    type: forward
    enabled: true
    host: 192.168.1.10
    port: 22424

  - name: backup-fluentd
    type: forward
    enabled: true
    host: 192.168.1.11
    port: 22424
```

### Custom Event Filtering

Modify the agent source code to add filtering logic before forwarding events (requires Go knowledge).

## Uninstallation

1. Stop the agent (if running as service):
   ```powershell
   sc stop SentinelAgent
   sc delete SentinelAgent
   ```

2. Remove files:
   ```powershell
   Remove-Item -Recurse -Force pipeline\agent
   ```

## Support & Additional Resources

- **Agent Source Code**: `pipeline/agent/agent_source_code/`
- **Build Instructions**: See `pipeline/agent/agent_source_code/README.md`
- **Fluentd Configuration**: See `configs/fluentd-configuration/conf.conf`
- **Alert Rules**: See `configs/vmalert-rules/alerts.yml`

## Quick Reference Commands

```powershell
# Start agent manually
.\sentinel-agent.exe -config .\agent.yaml

# Check if running
Get-Process sentinel-agent

# Test Fluentd connection
Test-NetConnection -ComputerName 127.0.0.1 -Port 22424

# View Windows Event Logs
Get-WinEvent -LogName Security -MaxEvents 10

# Check network connections
netstat -ano | findstr :22424
```
