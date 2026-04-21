# 🔪 Murder on a Vacation Resort — CTF Challenge

> *A noir detective web app built for the SecuriNets EPS CTF competition.*

---

## Overview

A fully interactive murder mystery CTF challenge. Players review suspects, weapons, locations, motives, evidence clues, and witness testimonies to identify the killer and submit the correct flag.

**Stack:** Python · Flask · Vanilla JS · CSS3

---

## Project Structure

```
murder-mystery/
├── app.py                  # Flask application + flag validation endpoint
├── requirements.txt        # Python dependencies
├── Dockerfile              # Container image definition
├── docker-compose.yml      # Compose service definition
├── .gitignore
├── .dockerignore
├── templates/
│   ├── index.html          # Landing page
│   └── case.html           # Full interactive case file
└── static/
    ├── css/
    │   └── style.css       # Noir detective aesthetic
    └── js/
        ├── particles.js    # Ambient particles (landing)
        └── case.js         # Tabs, flag submission, notes panel
```

---

## Running Locally

### Prerequisites

- Python 3.10+ installed
- `pip` available

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd murder-mystery
```

### 2. Create and activate a virtual environment

```bash
# Create venv
python -m venv venv

# Activate — Linux / macOS
source venv/bin/activate

# Activate — Windows (PowerShell)
.\venv\Scripts\Activate.ps1
```

### 3. Install Flask and dependencies

```bash
pip install -r requirements.txt
```

### 4. Start the app

```bash
python app.py
```

Open your browser at: **http://localhost:5000**

---

## Running with Docker

### Option A — Docker Compose (recommended)

```bash
# Build and start
docker compose up --build

# Stop
docker compose down
```

App available at: **http://localhost:5000**

### Option B — Docker only

```bash
# Build image
docker build -t murder-mystery-ctf .

# Run container
docker run -p 5000:5000 murder-mystery-ctf
```

---

## Deployment Guide

### Deploy to a VPS / Cloud Server

1. **SSH into your server** and install Docker:
   ```bash
   sudo apt update && sudo apt install -y docker.io docker-compose-plugin
   ```

2. **Transfer the project** (or clone from git):
   ```bash
   git clone <your-repo-url> /opt/murder-mystery
   cd /opt/murder-mystery
   ```

3. **Start the service:**
   ```bash
   docker compose up -d --build
   ```

4. **Expose port 5000** in your firewall / security group rules, or proxy with nginx:

   ```nginx
   server {
       listen 80;
       server_name your-domain.com;
       location / {
           proxy_pass http://127.0.0.1:5000;
           proxy_set_header Host $host;
           proxy_set_header X-Real-IP $remote_addr;
       }
   }
   ```

5. **(Optional) Add SSL** with certbot:
   ```bash
   sudo apt install -y certbot python3-certbot-nginx
   sudo certbot --nginx -d your-domain.com
   ```

---

## Flag Format

```
SECURINETSEPS{suspect-name_weapon-name_location-name_motive-name}
```

All lowercase, hyphenated multi-word values, separated by underscores.

---

## Features

- 🗂 **Tabbed case file** — Suspects, Weapons, Locations, Motives, Evidence, Testimonies
- 📝 **Detective Notes** — Persistent scratchpad saved to localStorage (press `N` to toggle)
- 🚩 **Flag submission** — Instant feedback via REST API
- 🎉 **Confetti burst** on correct flag
- 📱 **Fully responsive** — Works on mobile

---

## License

Built for SecuriNets EPS CTF. All rights reserved.