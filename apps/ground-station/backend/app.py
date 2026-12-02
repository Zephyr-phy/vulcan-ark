import asyncio
import json
import math
import random
from datetime import datetime, timezone
from typing import Dict, Any, List

from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Ground Station Backend")

# 开发阶段允许前端跨域（Vite dev server）
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()

def rand_points(n: int, r: float = 40.0) -> List[List[float]]:
    pts = []
    for _ in range(n):
        x = random.uniform(-r, r)
        z = random.uniform(-r, r)
        pts.append([x, 0.0, z])
    return pts

def make_packet(t: float) -> Dict[str, Any]:
    # 你后面接入真实模块时，只要保持 layers 结构一致即可
    # 所有 layer 都建议带：ts, source, confidence(可选), payload
    team = []
    for i in range(5):
        ang = t * 0.6 + i * 1.2
        team.append({
            "id": f"FF-{i+1}",
            "pos": [25 * math.cos(ang), 0.0, 25 * math.sin(ang)],
            "status": "ok"
        })

    victims = []
    for i in range(3):
        ang = t * 0.35 + i * 2.1
        victims.append({
            "id": f"V-{i+1}",
            "pos": [18 * math.cos(ang + 1.0), 0.0, 18 * math.sin(ang + 1.0)],
            "error_m": random.choice([3, 5, 10]),
            "confidence": random.choice([0.55, 0.7, 0.85]),
            "source": "sim"
        })

    hazards = []
    for i in range(4):
        hazards.append({
            "id": f"H-{i+1}",
            "pos": [random.uniform(-30, 30), 0.0, random.uniform(-30, 30)],
            "level": random.choice(["low", "med", "high"]),
            "type": random.choice(["heat", "toxic", "flammable"])
        })

    # passability 用非常简化的“阻塞块”演示
    blocked = rand_points(8, r=35.0)

    return {
        "ts": now_iso(),
        "layers": {
            "passability": {
                "ts": now_iso(),
                "source": "sim",
                "payload": {"blocked_centers": blocked}
            },
            "hazards": {
                "ts": now_iso(),
                "source": "sim",
                "payload": {"hazards": hazards}
            },
            "team": {
                "ts": now_iso(),
                "source": "sim",
                "payload": {"team": team}
            },
            "victims": {
                "ts": now_iso(),
                "source": "sim",
                "payload": {"victims": victims}
            },
        }
    }

@app.websocket("/ws/telemetry")
async def ws_telemetry(ws: WebSocket):
    await ws.accept()
    t = 0.0
    try:
        while True:
            pkt = make_packet(t)
            await ws.send_text(json.dumps(pkt))
            await asyncio.sleep(0.5)  # 模拟 2Hz 更新
            t += 0.5
    except WebSocketDisconnect:
        return
    except Exception:
        # 保守处理：直接断开
        await ws.close()

from fastapi.staticfiles import StaticFiles
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
DIST_DIR = BASE_DIR.parent / "frontend" / "dist"

if DIST_DIR.exists():
    app.mount("/", StaticFiles(directory=str(DIST_DIR), html=True), name="static")