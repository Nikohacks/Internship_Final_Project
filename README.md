# Security Event Monitoring & Alerting System

A comprehensive security monitoring platform that collects Windows event logs, processes them through a centralized pipeline, detects threats using Sigma rules, and provides a real-time web dashboard for SOC analysts.

## 📋 Table of Contents

- [Overview](#overview)
- [System Architecture](#system-architecture)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Setup Instructions](#setup-instructions)
  - [Agent Setup](#agent-setup)
  - [Backend Setup](#backend-setup)
  - [Frontend Setup](#frontend-setup)
  - [Pipeline Setup](#pipeline-setup)
- [Usage](#usage)
- [API Documentation](#api-documentation)
- [Configuration](#configuration)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)

---

## 🎯 Overview

This project implements a **Security Information and Event Management (SIEM)** system designed for Windows environments. It provides:

- **Real-time event collection** from Windows endpoints
- **Centralized log aggregation** and normalization
- **Threat detection** using industry-standard Sigma rules
- **Alert management** with SOC workflow support
- **Interactive dashboard** for monitoring and analysis

### Use Cases

- **Security Operations Centers (SOC)**: Monitor and respond to security incidents
- **Threat Hunting**: Analyze logs for suspicious activities
- **Compliance Monitoring**: Track security events for audit requirements
- **Incident Response**: Investigate and correlate security events

---

## 🏗️ System Architecture

### High-Level Design

```
┌─────────────────┐
│  Windows Agent  │  (Sentinel Agent)
│   Event Logs    │
└────────┬────────┘
         │ Forward Protocol
         ▼
┌─────────────────┐
│    Fluentd      │  (Log Aggregator & Normalizer)
│  ECS Formatter  │
└────────┬────────┘
         │ HTTP/JSON
         ▼
┌─────────────────┐
│ VictoriaLogs    │  (Log Storage & Query Engine)
│   Time-Series   │
└────────┬────────┘
         │ LogsQL
         ▼
┌─────────────────┐
│    VMAlert      │  (Alert Engine - Sigma Rules)
└────────┬────────┘
         │ Webhook
         ▼
┌─────────────────┐
│  FastAPI Backend│  (Alert Management API)
│  SQLite DB      │
└────────┬────────┘
         │ REST API
         ▼
┌─────────────────┐
│  React Frontend │  (SOC Dashboard)
│   Tailwind CSS  │
└─────────────────┘
```

### Component Flow

1. **Event Collection Layer**
   - **Sentinel Agent** runs on Windows machines
   - Collects Security and System event logs
   - Forwards to Fluentd using Fluent Forward protocol

2. **Processing Layer**
   - **Fluentd** receives events from agents
   - Normalizes logs to ECS (Elastic Common Schema) format
   - Sends to VictoriaLogs via HTTP

3. **Storage Layer**
   - **VictoriaLogs** stores logs in time-series format
   - Provides fast queries using LogsQL
   - Retains historical data

4. **Detection Layer**
   - **VMAlert** queries VictoriaLogs with Sigma rules
   - Detects suspicious patterns (AD attacks, privilege escalation, etc.)
   - Triggers webhooks when rules match

5. **Management Layer**
   - **FastAPI Backend** receives alerts via webhooks
   - Stores alerts in SQLite database
   - Provides REST API for dashboard

6. **Presentation Layer**
   - **React Dashboard** displays alerts and statistics
   - Allows SOC analysts to triage and manage alerts
   - Shows log timeseries visualization

---

## ✨ Features

### Agent Features
- ✅ Lightweight Windows event collector
- ✅ Security and System log channels
- ✅ Real-time event forwarding
- ✅ Configurable polling intervals
- ✅ No external dependencies

### Backend Features
- ✅ RESTful API for alert management
- ✅ Alert deduplication
- ✅ SOC workflow status tracking (firing, acknowledged, investigating, resolved, etc.)
- ✅ Statistics and aggregations
- ✅ Log timeseries queries
- ✅ Webhook ingestion from VMAlert

### Frontend Features
- ✅ Real-time alert dashboard
- ✅ Alert filtering by status and severity
- ✅ Alert search by name
- ✅ Status update with workflow states
- ✅ Statistics cards (total, firing, resolved, by severity)
- ✅ Timeseries chart for log visualization
- ✅ Responsive design with Tailwind CSS

### Detection Features
- ✅ 20+ Sigma rules for Active Directory attacks
- ✅ Rules for privilege escalation detection
- ✅ Credential access monitoring
- ✅ Lateral movement detection
- ✅ Defense evasion detection
- ✅ Configurable alert intervals

---

## 🛠️ Technology Stack

### Agent
- **Language**: Go
- **Build Tool**: PowerShell script
- **Protocol**: Fluent Forward

### Backend
- **Framework**: FastAPI (Python)
- **Database**: SQLite with SQLAlchemy ORM
- **API**: RESTful with Pydantic models
- **Server**: Uvicorn ASGI

### Frontend
- **Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS v4
- **Charts**: Recharts
- **HTTP Client**: Fetch API

### Pipeline
- **Log Aggregator**: Fluentd
- **Log Storage**: VictoriaLogs
- **Alert Engine**: VMAlert
- **Rules**: Sigma (YAML format)

---

## 📁 Project Structure

```
Internship_Final_Project/
├── backend/                    # FastAPI backend
│   ├── main.py                 # API endpoints and webhook handler
│   ├── database.py             # SQLAlchemy models and DB setup
│   ├── requirements.txt        # Python dependencies
│   ├── alerts.db               # SQLite database (auto-generated)
│   └── .venv/                  # Virtual environment
│
├── frontend/                   # React dashboard
│   ├── src/
│   │   ├── App.jsx             # Main application component
│   │   ├── components/
│   │   │   ├── AlertsTable.jsx # Alert listing and management
│   │   │   ├── StatsCards.jsx  # Statistics display
│   │   │   └── TimeseriesChart.jsx  # Log visualization
│   │   ├── api.js              # API client functions
│   │   └── main.jsx            # React entry point
│   ├── package.json
│   ├── vite.config.js
│   └── dist/                   # Production build output
│
├── pipeline/                   # Event collection pipeline
│   └── agent/
│       ├── sentinel-agent.exe  # Pre-built Windows agent
│       ├── agent.yaml          # Agent configuration
│       └── agent_source_code/  # Go source code
│           ├── main_windows.go
│           ├── build.ps1       # Build script
│           └── README.md
│
├── configs/                    # Configuration files
│   ├── vmalert-rules/
│   │   └── alerts.yml          # Sigma detection rules
│   ├── fluentd-configuration/
│   │   ├── conf.conf           # Fluentd config
│   │   └── filter_ecs_normalizer.rb  # ECS normalizer plugin
│   └── AGENT_SETUP.md          # Agent setup documentation
│
├── local-files/                # Local helper files (not tracked by git)
│
├── .gitignore
└── README.md                   # This file
```

---

## 📦 Prerequisites

### For Agent
- Windows Server 2016+ or Windows 10+
- Administrator privileges
- Network access to Fluentd server

### For Backend
- Python 3.8+
- pip (Python package manager)

### For Frontend
- Node.js 16+
- npm or yarn

### For Pipeline (if running locally)
- Docker (recommended) or manual installation of:
  - Fluentd
  - VictoriaLogs
  - VMAlert

---

## 🚀 Setup Instructions

### 1. Agent Setup

The agent collects Windows event logs and forwards them to the pipeline.

#### Quick Start

1. **Navigate to agent directory**:
   ```powershell
   cd pipeline\agent
   ```

2. **Configure agent** (optional):
   ```powershell
   notepad agent.yaml
   ```
   
   Update the Fluentd host if needed:
   ```yaml
   outputs:
     - name: fluentd
       host: 127.0.0.1  # Change this to your Fluentd server IP
       port: 22424
   ```

3. **Run agent as Administrator**:
   ```powershell
   .\sentinel-agent.exe -config .\agent.yaml
   ```

4. **Verify agent is running**:
   - Check console output for event logs
   - Verify connection to Fluentd on port 22424

📖 **Detailed Instructions**: See [`configs/AGENT_SETUP.md`](configs/AGENT_SETUP.md)

---

### 2. Backend Setup

The backend provides the REST API for alert management.

#### Installation

1. **Navigate to backend directory**:
   ```powershell
   cd backend
   ```

2. **Create virtual environment**:
   ```powershell
   python -m venv .venv
   ```

3. **Activate virtual environment**:
   ```powershell
   .\.venv\Scripts\Activate.ps1
   ```

4. **Install dependencies**:
   ```powershell
   pip install -r requirements.txt
   ```

#### Configuration

1. **(Optional) Create `.env` file** for custom settings:
   ```env
   DATABASE_URL=sqlite:///./alerts.db
   VICTORIA_LOGS_URL=http://localhost:9428
   ```

#### Running the Backend

1. **Start the server**:
   ```powershell
   uvicorn main:app --host 0.0.0.0 --port 8000 --reload
   ```

2. **Verify backend is running**:
   - Open browser: http://localhost:8000/health
   - Should return: `{"status": "healthy", "timestamp": "..."}`

3. **Access API documentation**:
   - Swagger UI: http://localhost:8000/docs
   - ReDoc: http://localhost:8000/redoc

#### Backend API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/health` | GET | Health check |
| `/api/v2/alerts` | POST | Webhook for receiving alerts from VMAlert |
| `/api/alerts` | GET | List alerts with filtering and pagination |
| `/api/alerts/stats` | GET | Get alert statistics |
| `/api/alerts/{id}/status` | PATCH | Update alert status |
| `/api/logs/timeseries` | GET | Query log timeseries from VictoriaLogs |

---

### 3. Frontend Setup

The frontend provides a web dashboard for SOC analysts.

#### Installation

1. **Navigate to frontend directory**:
   ```powershell
   cd frontend
   ```

2. **Install dependencies**:
   ```powershell
   npm install
   ```

#### Configuration

1. **Update API endpoint** (if backend is not on localhost):
   
   Edit `src/api.js`:
   ```javascript
   const API_BASE_URL = 'http://localhost:8000';  // Change this if needed
   ```

#### Running the Frontend

1. **Start development server**:
   ```powershell
   npm run dev
   ```

2. **Access dashboard**:
   - Open browser: http://localhost:3000
   - Default Vite port is 5173, but may vary

3. **Build for production**:
   ```powershell
   npm run build
   ```
   
   Output will be in `dist/` folder.

#### Frontend Features

- **Alert Table**: View, search, and filter alerts
- **Statistics Cards**: See total, firing, resolved counts
- **Severity Breakdown**: Visual breakdown by severity level
- **Status Management**: Update alert workflow status
- **Timeseries Chart**: Visualize log volumes over time

---

### 4. Pipeline Setup

The pipeline processes logs and generates alerts.

#### Components

1. **Fluentd** (Port 22424): Receives events from agents
2. **VictoriaLogs** (Port 9428): Stores and queries logs
3. **VMAlert** (Port 8880): Evaluates Sigma rules

#### Using Docker Compose (Recommended)

Create a `docker-compose.yml`:

```yaml
version: '3.8'

services:
  fluentd:
    image: fluent/fluentd:latest
    ports:
      - "22424:22424"
    volumes:
      - ./configs/fluentd-configuration:/fluentd/etc
    command: fluentd -c /fluentd/etc/conf.conf

  victorialogs:
    image: victoriametrics/victoria-logs:latest
    ports:
      - "9428:9428"
    volumes:
      - ./pipeline/victoria-logs:/victoria-logs-data

  vmalert:
    image: victoriametrics/vmalert:latest
    ports:
      - "8880:8880"
    volumes:
      - ./configs/vmalert-rules:/etc/alerts
    command:
      - '--datasource.url=http://victorialogs:9428'
      - '--notifier.url=http://host.docker.internal:8000/api/v2/alerts'
      - '--rule=/etc/alerts/*.yml'
      - '--evaluationInterval=10s'
```

Start the pipeline:
```powershell
docker-compose up -d
```

#### Manual Setup

Install each component separately and configure according to their documentation:
- Fluentd: https://docs.fluentd.org/
- VictoriaLogs: https://docs.victoriametrics.com/VictoriaLogs/
- VMAlert: https://docs.victoriametrics.com/vmalert.html

---

## 📊 Usage

### Starting the System

1. **Start Pipeline** (Fluentd, VictoriaLogs, VMAlert):
   ```powershell
   docker-compose up -d
   ```

2. **Start Backend**:
   ```powershell
   cd backend
   .\.venv\Scripts\Activate.ps1
   uvicorn main:app --host 0.0.0.0 --port 8000
   ```

3. **Start Frontend**:
   ```powershell
   cd frontend
   npm run dev
   ```

4. **Start Agent** (on Windows machines to monitor):
   ```powershell
   cd pipeline\agent
   .\sentinel-agent.exe -config .\agent.yaml
   ```

5. **Access Dashboard**: http://localhost:3000

### SOC Workflow

1. **Monitor Alerts**: View incoming alerts on the dashboard
2. **Triage**: Review alert details and severity
3. **Update Status**:
   - `firing`: New alert (default)
   - `acknowledged`: SOC analyst has seen it
   - `investigating`: Under active investigation
   - `escalated`: Escalated to senior analyst
   - `resolved`: Issue resolved
   - `false_positive`: Not a real threat

4. **Analyze**: Use timeseries chart to correlate events
5. **Investigate**: Query VictoriaLogs for related events

---

## 📖 API Documentation

### Get Alerts

```http
GET /api/alerts?status=firing&severity=high&limit=50&offset=0
```

**Query Parameters**:
- `status`: Filter by status (firing, resolved, all)
- `severity`: Filter by severity (critical, high, medium, low)
- `alert_name`: Search by alert name (partial match)
- `limit`: Results per page (default: 50, max: 200)
- `offset`: Pagination offset (default: 0)

**Response**:
```json
[
  {
    "id": 1,
    "alert_name": "Mimikatz_DC_Sync",
    "status": "firing",
    "severity": "high",
    "labels": {"alertname": "Mimikatz_DC_Sync", "severity": "high"},
    "annotations": {"summary": "...", "description": "..."},
    "starts_at": "2024-12-20T10:30:00Z",
    "ends_at": null,
    "created_at": "2024-12-20T10:30:05Z"
  }
]
```

### Update Alert Status

```http
PATCH /api/alerts/{alert_id}/status
Content-Type: application/json

{
  "status": "acknowledged"
}
```

**Allowed Status Values**:
- `firing`
- `acknowledged`
- `investigating`
- `escalated`
- `resolved`
- `false_positive`

### Get Statistics

```http
GET /api/alerts/stats
```

**Response**:
```json
{
  "total": 150,
  "firing": 25,
  "resolved": 100,
  "by_severity": {
    "critical": 5,
    "high": 20,
    "medium": 50,
    "low": 75
  }
}
```

### Query Log Timeseries

```http
GET /api/logs/timeseries?start=2024-12-20T00:00:00Z&end=2024-12-20T23:59:59Z&interval=5m&levels=high,critical
```

**Query Parameters**:
- `start`: Start timestamp (ISO 8601 with timezone)
- `end`: End timestamp (ISO 8601 with timezone)
- `interval`: Bucket interval (e.g., 5m, 1h, 1d)
- `levels`: Comma-separated severity levels
- `query`: Additional LogsQL filter (optional)

---

## ⚙️ Configuration

### Agent Configuration

Edit `pipeline/agent/agent.yaml`:

```yaml
service:
  flush: 1s
  log_level: info

input:
  channels:
    - system
    - Security
    - Application  # Add more channels
  interval: 1s     # Adjust polling frequency

outputs:
  - name: fluentd
    host: 192.168.1.10  # Update Fluentd server
    port: 22424
```

### Backend Configuration

Create `backend/.env`:

```env
DATABASE_URL=sqlite:///./alerts.db
VICTORIA_LOGS_URL=http://localhost:9428
```

### Frontend Configuration

Edit `frontend/src/api.js`:

```javascript
const API_BASE_URL = 'http://your-backend-server:8000';
```

### Alert Rules Configuration

Add or modify Sigma rules in `configs/vmalert-rules/alerts.yml`:

```yaml
groups:
- name: Custom Rules
  type: vlogs
  interval: 10s
  rules:
  - alert: Custom_Alert_Name
    expr: event.code:=4625 | stats count() as matches | filter matches:>5
    for: 0s
    labels:
      severity: medium
    annotations:
      summary: Failed login attempts detected
      description: Multiple failed login attempts from same source
```

---

## 🐛 Troubleshooting

### Agent Issues

**Problem**: Agent not collecting events
- **Solution**: Run PowerShell as Administrator
- **Check**: Windows Event Log service is running

**Problem**: Cannot connect to Fluentd
- **Solution**: 
  - Verify Fluentd is running and listening on port 22424
  - Check firewall rules
  - Test connection: `Test-NetConnection -ComputerName 127.0.0.1 -Port 22424`

### Backend Issues

**Problem**: Import errors
- **Solution**: Activate virtual environment and reinstall dependencies
  ```powershell
  .\.venv\Scripts\Activate.ps1
  pip install -r requirements.txt
  ```

**Problem**: Database errors
- **Solution**: Delete `alerts.db` and restart backend (will recreate DB)

**Problem**: CORS errors from frontend
- **Solution**: Check `allow_origins` in `main.py` matches frontend URL

### Frontend Issues

**Problem**: Cannot fetch alerts
- **Solution**: Verify backend is running on http://localhost:8000
- **Check**: API_BASE_URL in `src/api.js` is correct

**Problem**: Build errors
- **Solution**: Delete `node_modules` and reinstall
  ```powershell
  Remove-Item -Recurse node_modules
  npm install
  ```

### Pipeline Issues

**Problem**: No alerts generated
- **Solution**:
  1. Check VMAlert is querying VictoriaLogs
  2. Verify rules syntax in `alerts.yml`
  3. Check VMAlert logs for errors

**Problem**: Events not in VictoriaLogs
- **Solution**:
  1. Check Fluentd is receiving events from agent
  2. Verify Fluentd output configuration points to VictoriaLogs
  3. Check VictoriaLogs is running on port 9428

---

## 🤝 Contributing

Contributions are welcome! Please follow these guidelines:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

### Areas for Improvement

- Add more Sigma rules for additional attack patterns
- Implement user authentication and RBAC
- Add email/Slack notifications for critical alerts
- Implement alert correlation and incident grouping
- Add support for Linux event collection
- Create Grafana dashboards for visualization
- Add unit and integration tests

---

## 📝 License

This project is for educational and research purposes.

---

## 🙏 Acknowledgments

- **Sigma Rules**: https://github.com/SigmaHQ/sigma
- **VictoriaMetrics**: https://victoriametrics.com/
- **Fluentd**: https://www.fluentd.org/
- **FastAPI**: https://fastapi.tiangolo.com/
- **React**: https://react.dev/

---

## 📞 Support

For issues and questions:
- Check the [Troubleshooting](#troubleshooting) section
- Review component documentation in `configs/` folder
- Open an issue in the repository

---

**Built with ❤️ for Security Operations**
