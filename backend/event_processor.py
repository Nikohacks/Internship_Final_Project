#!/usr/bin/env python3
"""
Event Processor - Transforms Windows Security Events into Alerts
Reads from local log file and posts to backend API
"""

import json
import requests
import time
from datetime import datetime, timezone
from pathlib import Path
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

BACKEND_URL = "http://127.0.0.1:8000/api/v2/alerts"
PROCESSED_EVENTS_FILE = Path("backend/.processed_events")

# Windows Event IDs that are security-relevant
SECURITY_EVENT_IDS = {
    4625: {"name": "Failed Login Attempt", "severity": "high"},
    4624: {"name": "Successful Login", "severity": "low"},
    4720: {"name": "User Account Created", "severity": "medium"},
    4722: {"name": "User Account Enabled", "severity": "low"},
    4723: {"name": "User Password Changed", "severity": "low"},
    4724: {"name": "User Password Reset", "severity": "medium"},
    4725: {"name": "User Account Disabled", "severity": "medium"},
    4726: {"name": "User Account Deleted", "severity": "high"},
    4733: {"name": "Security Group Modified", "severity": "medium"},
    4734: {"name": "Security Group Deleted", "severity": "high"},
    4799: {"name": "Security Group Enumeration", "severity": "low"},
    4688: {"name": "Process Created", "severity": "low"},
    4697: {"name": "Service Installed", "severity": "medium"},
    4719: {"name": "Audit Policy Changed", "severity": "high"},
}

def parse_event_record(record):
    """Parse a Windows event record"""
    try:
        event_id = record.get("event_id", "unknown")
        
        if int(event_id) not in SECURITY_EVENT_IDS:
            return None
        
        event_info = SECURITY_EVENT_IDS[int(event_id)]
        
        # Extract labels from event record
        labels = {
            "alertname": event_info["name"],
            "severity": event_info["severity"],
            "event_id": str(event_id),
            "computer": record.get("computer", "unknown"),
            "source": "windows_security_audit",
        }
        
        # Add user info if available
        if "SubjectUserName" in record:
            labels["user"] = record["SubjectUserName"]
        
        # Create alert in Alertmanager format
        timestamp = record.get("time", time.time())
        if isinstance(timestamp, str):
            try:
                timestamp = int(timestamp)
            except (ValueError, TypeError):
                timestamp = int(time.time())
        
        alert = {
            "labels": labels,
            "annotations": {
                "summary": event_info["name"],
                "description": f"Windows Security Event: {event_info['name']}",
                "event_data": json.dumps(record, default=str)[:500],  # Truncate
            },
            "startsAt": datetime.fromtimestamp(timestamp, tz=timezone.utc).isoformat().replace("+00:00", "Z"),
            "endsAt": "0001-01-01T00:00:00Z",
        }
        
        return alert
    except Exception as e:
        logger.warning(f"Failed to parse event: {e}")
        return None


def send_alerts_to_backend(alerts):
    """Send alerts to backend API"""
    if not alerts:
        return 0
    
    try:
        logger.info(f"Sending {len(alerts)} alerts to backend...")
        response = requests.post(
            BACKEND_URL,
            json=alerts,
            timeout=5,
        )
        
        if response.status_code == 200:
            logger.info(f"✓ Successfully sent {len(alerts)} alerts")
            return len(alerts)
        else:
            logger.error(f"✗ Backend returned {response.status_code}: {response.text}")
            return 0
            
    except requests.ConnectionError:
        logger.error("✗ Cannot connect to backend. Is it running on http://127.0.0.1:8000?")
        return 0
    except Exception as e:
        logger.error(f"✗ Error sending alerts: {e}")
        return 0


def load_processed_event_ids():
    """Load set of already processed event IDs"""
    if PROCESSED_EVENTS_FILE.exists():
        try:
            with open(PROCESSED_EVENTS_FILE) as f:
                return set(f.read().split("\n"))
        except Exception:
            return set()
    return set()


def save_processed_event_ids(event_ids):
    """Save processed event IDs"""
    try:
        with open(PROCESSED_EVENTS_FILE, "w") as f:
            f.write("\n".join(event_ids))
    except Exception as e:
        logger.warning(f"Could not save processed events: {e}")


def main():
    """Main event processor loop"""
    logger.info("Starting Windows Security Event Processor...")
    logger.info(f"Backend URL: {BACKEND_URL}")
    
    processed_ids = load_processed_event_ids()
    total_sent = 0
    
    # This would normally read from a live event source
    # For now, it demonstrates the structure
    logger.info("Waiting for security events...")
    logger.info("Events will be collected by Sentinel Agent and processed here")
    
    while True:
        try:
            # In production, events would come from a file, socket, or queue
            # This is a placeholder for the event collection logic
            time.sleep(10)
            
        except KeyboardInterrupt:
            logger.info(f"Shutting down. Sent {total_sent} alerts total.")
            break
        except Exception as e:
            logger.error(f"Error in main loop: {e}")
            time.sleep(5)


if __name__ == "__main__":
    main()
