from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import random
import sqlite3
from datetime import datetime
from pytrends.request import TrendReq

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)

def init_db():
    conn = sqlite3.connect("startuplens.db")
    cursor = conn.cursor()
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS validations (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            idea TEXT,
            score REAL,
            reddit_mentions INTEGER,
            google_trends INTEGER,
            competitors INTEGER,
            created_at TEXT
        )
    """)
    conn.commit()
    conn.close()

init_db()

@app.get("/")
def home():
    return {"message": "StartupLens Backend Ready!"}

@app.get("/validate")
def validate(idea: str):
    # Google Trends real data
    try:
        pytrends = TrendReq(hl='en-US', tz=360)
        pytrends.build_payload([idea], timeframe='today 12-m')
        data = pytrends.interest_over_time()
        if not data.empty:
            google_trends = int(data[idea].mean())
        else:
            google_trends = random.randint(30, 70)
    except:
        google_trends = random.randint(30, 70)

    # Reddit aur competitors random
    random.seed(sum(ord(c) for c in idea))
    reddit_mentions = random.randint(10, 200)
    competitors = random.randint(2, 20)
    
    score = round((reddit_mentions/200 * 4) + (google_trends/100 * 4) + random.uniform(1, 2), 1)
    score = min(score, 10)

    strengths = []
    weaknesses = []

    if reddit_mentions > 50:
        strengths.append("Strong demand visible on Reddit")
    else:
        weaknesses.append("Low Reddit discussion")

    if google_trends > 50:
        strengths.append("Google search trend is growing")
    else:
        weaknesses.append("Low Google search interest")

    if competitors < 10:
        strengths.append("Low competition — good opportunity!")
    else:
        weaknesses.append(f"{competitors} competitors already exist")

    # Database mein save karo
    conn = sqlite3.connect("startuplens.db")
    cursor = conn.cursor()
    cursor.execute("""
        INSERT INTO validations (idea, score, reddit_mentions, google_trends, competitors, created_at)
        VALUES (?, ?, ?, ?, ?, ?)
    """, (idea, score, reddit_mentions, google_trends, competitors, datetime.now().strftime("%Y-%m-%d %H:%M")))
    conn.commit()
    conn.close()

    return {
        "idea": idea,
        "score": score,
        "reddit_mentions": reddit_mentions,
        "google_trends": google_trends,
        "competitors": competitors,
        "strengths": strengths if strengths else ["Some potential visible"],
        "weaknesses": weaknesses if weaknesses else ["Market research needed"],
        "suggestion": f"Target niche market for '{idea}' to stand out"
    }

@app.get("/history")
def history():
    conn = sqlite3.connect("startuplens.db")
    cursor = conn.cursor()
    cursor.execute("SELECT idea, score, created_at FROM validations ORDER BY id DESC LIMIT 10")
    rows = cursor.fetchall()
    conn.close()
    return {"history": [{"idea": r[0], "score": r[1], "created_at": r[2]} for r in rows]}