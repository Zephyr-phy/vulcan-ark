# Prototype architecture

The current ground-station application has two parts:

1. `apps/ground-station/backend/app.py` serves a FastAPI WebSocket endpoint at `/ws/telemetry`. It generates sample packets every 0.5 seconds.
2. `apps/ground-station/frontend` is a Vite/Three.js interface that renders the incoming layers.

Each packet contains a timestamp and four layers: `passability`, `hazards`, `team`, and `victims`. Each layer has its own timestamp, source (`sim`), and payload. The current data is random or algorithmic sample data; it has no sensor ingestion, persistence, authentication, or operational reliability guarantees.

The separate `apps/website` Next.js application presents the project concept. It does not connect to the ground-station backend.

The documents in `proposals/` describe the broader project direction. They are not an implementation specification for the current demo.
