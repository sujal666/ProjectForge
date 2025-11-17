from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="ProjectForge Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
async def health():
    return {"status": "ok"}

class JDIn(BaseModel):
    text: str

@app.post("/jd/analyze")
async def analyze_jd(jd: JDIn):
    return {"skills": [], "text_preview": jd.text[:200]}
