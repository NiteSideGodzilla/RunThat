from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
import uuid
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional, Literal
from datetime import datetime

from seed_data import SEED_MAP

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI(title="RunThat API")
api_router = APIRouter(prefix="/api")

# ---------- Models ----------
class LeadCreate(BaseModel):
    email: EmailStr
    plan: Literal['starter', 'pro', 'enterprise', 'unknown'] = 'unknown'
    source: str = 'unknown'

class Lead(LeadCreate):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    created_at: datetime = Field(default_factory=datetime.utcnow)

class NewsletterCreate(BaseModel):
    email: EmailStr

class Newsletter(NewsletterCreate):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    created_at: datetime = Field(default_factory=datetime.utcnow)

class ContactCreate(BaseModel):
    name: str
    email: EmailStr
    company: Optional[str] = None
    message: Optional[str] = None

class Contact(ContactCreate):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    created_at: datetime = Field(default_factory=datetime.utcnow)

# Basic content response models (permissive)
class ContentItem(BaseModel):
    class Config:
        extra = "allow"

# ---------- Root ----------
@api_router.get("/")
async def root():
    return {"message": "RunThat API is up", "version": "1.0"}

@api_router.get("/health")
async def health():
    try:
        await db.command("ping")
        return {"status": "ok", "db": "connected"}
    except Exception as e:
        raise HTTPException(status_code=503, detail=str(e))

# ---------- Lead capture ----------
@api_router.post("/leads", response_model=Lead)
async def create_lead(payload: LeadCreate):
    lead = Lead(**payload.dict())
    await db.leads.insert_one(lead.dict())
    return lead

@api_router.get("/leads", response_model=List[Lead])
async def list_leads(limit: int = 100):
    docs = await db.leads.find({}, {"_id": 0}).sort("created_at", -1).to_list(limit)
    return docs

# ---------- Newsletter ----------
@api_router.post("/newsletter", response_model=Newsletter)
async def subscribe_newsletter(payload: NewsletterCreate):
    existing = await db.newsletter_subs.find_one({"email": payload.email}, {"_id": 0})
    if existing:
        return Newsletter(**existing)
    sub = Newsletter(**payload.dict())
    await db.newsletter_subs.insert_one(sub.dict())
    return sub

@api_router.get("/newsletter", response_model=List[Newsletter])
async def list_newsletter(limit: int = 100):
    docs = await db.newsletter_subs.find({}, {"_id": 0}).sort("created_at", -1).to_list(limit)
    return docs

# ---------- Contact ----------
@api_router.post("/contact", response_model=Contact)
async def create_contact(payload: ContactCreate):
    contact = Contact(**payload.dict())
    await db.contacts.insert_one(contact.dict())
    return contact

@api_router.get("/contact", response_model=List[Contact])
async def list_contacts(limit: int = 100):
    docs = await db.contacts.find({}, {"_id": 0}).sort("created_at", -1).to_list(limit)
    return docs

# ---------- Content endpoints ----------
async def _list_content(collection: str):
    docs = await db[collection].find({}, {"_id": 0}).sort("order", 1).to_list(200)
    return docs

@api_router.get("/testimonials")
async def get_testimonials():
    return await _list_content("testimonials")

@api_router.get("/case-studies")
async def get_case_studies():
    return await _list_content("case_studies")

@api_router.get("/blog-posts")
async def get_blog_posts():
    return await _list_content("blog_posts")

@api_router.get("/pricing")
async def get_pricing():
    return await _list_content("pricing_tiers")

@api_router.get("/faqs")
async def get_faqs():
    return await _list_content("faqs")

@api_router.get("/stats")
async def get_stats():
    return await _list_content("stats")

# ---------- Startup seeding ----------
# Collections that should always match latest seed data (marketing content).
FORCE_RESEED = {"pricing_tiers"}

@app.on_event("startup")
async def seed_content():
    for coll, items in SEED_MAP.items():
        if coll in FORCE_RESEED:
            await db[coll].delete_many({})
        count = await db[coll].count_documents({})
        if count == 0 and items:
            docs = [{"id": str(uuid.uuid4()), **item} for item in items]
            await db[coll].insert_many(docs)
            logging.info(f"Seeded {len(docs)} docs into '{coll}'")

app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
