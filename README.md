# Vulcan Ark

Vulcan Ark is a FoNS-MAD project exploring situational awareness for firefighters in low-visibility, GPS-denied environments. This repository contains a public project website, a **simulation-only** ground-station prototype, and selected project proposals. It is a research prototype, not a field-ready safety system.

## Repository map

| Path | Purpose | Status |
| --- | --- | --- |
| [`apps/website`](apps/website) | Next.js project website | Starter site |
| [`apps/ground-station`](apps/ground-station) | FastAPI telemetry simulator and Three.js dashboard | Local demo using generated data |
| [`docs/architecture.md`](docs/architecture.md) | Current prototype architecture and limitations | Documentation |
| [`docs/proposals`](docs/proposals) | Selected FoNS-MAD proposal documents | Project record |

## Run the ground-station demo

Requirements: Python 3, Node.js, and npm. Run these commands in separate terminals:

```powershell
cd apps/ground-station/backend
python -m venv .venv
.\.venv\Scripts\python -m pip install -r requirements.txt
.\.venv\Scripts\python -m uvicorn app:app --host 127.0.0.1 --port 8000
```

```powershell
cd apps/ground-station/frontend
npm ci
npm run dev
```

Open the Vite URL shown in the terminal. The backend sends generated telemetry over `/ws/telemetry`; no real sensors or responders are connected.

## Run the website

```powershell
cd apps/website
npm ci
npm run dev
```

Open `http://localhost:3000`. Edit the site copy in `apps/website/content/site.ts`.

## Scope and limitations

The ground station visualizes simulated passability, hazard, team, and victim layers. Its positions, risk levels, and confidence values are generated for demonstration. Do not use it for operational decisions. The proposals describe research goals and should not be read as evidence that all described capabilities have been built.

Large presentation footage, downloaded third-party CAD/source archives, private working files, duplicate packages, and empty design placeholders are intentionally absent from this repository.

## Project status

The website and ground-station prototype can be run locally. Hardware integration, validated localization, and fireground testing remain future work.
