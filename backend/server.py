from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import asyncio
import logging
import resend
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr
from typing import Optional, List
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Resend
RESEND_API_KEY = os.environ.get('RESEND_API_KEY', '')
SENDER_EMAIL = os.environ.get('SENDER_EMAIL', 'onboarding@resend.dev')
CONTACT_RECIPIENT_EMAIL = os.environ.get('CONTACT_RECIPIENT_EMAIL', 'thehouzhospitalitygroup@gmail.com')
if RESEND_API_KEY:
    resend.api_key = RESEND_API_KEY

app = FastAPI()
api_router = APIRouter(prefix="/api")

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


# ---------- Models ----------
class ContactInquiry(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    full_name: str
    email: EmailStr
    phone: str
    subject: Optional[str] = None
    message: str
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


class ContactInquiryCreate(BaseModel):
    full_name: str
    email: EmailStr
    phone: str
    subject: Optional[str] = None
    message: str


# ---------- Helpers ----------
def _build_html_email(payload: ContactInquiryCreate) -> str:
    subject = payload.subject or "General Inquiry"
    return f"""
    <html>
      <body style="background:#0A0A0A;color:#F5F1E8;font-family:Helvetica,Arial,sans-serif;padding:32px;">
        <table width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;margin:0 auto;background:#0A0A0A;border:1px solid #D4AF37;">
          <tr>
            <td style="padding:32px;border-bottom:1px solid rgba(212,175,55,0.3);">
              <h1 style="color:#D4AF37;margin:0;letter-spacing:0.15em;text-transform:uppercase;font-size:22px;">New Inquiry</h1>
              <p style="color:rgba(245,241,232,0.6);margin:8px 0 0;font-size:12px;letter-spacing:0.1em;text-transform:uppercase;">The Houz Hospitality Group</p>
            </td>
          </tr>
          <tr>
            <td style="padding:32px;">
              <p style="margin:0 0 8px;color:#D4AF37;font-size:11px;letter-spacing:0.2em;text-transform:uppercase;">Name</p>
              <p style="margin:0 0 24px;color:#F5F1E8;font-size:16px;">{payload.full_name}</p>

              <p style="margin:0 0 8px;color:#D4AF37;font-size:11px;letter-spacing:0.2em;text-transform:uppercase;">Email</p>
              <p style="margin:0 0 24px;color:#F5F1E8;font-size:16px;">{payload.email}</p>

              <p style="margin:0 0 8px;color:#D4AF37;font-size:11px;letter-spacing:0.2em;text-transform:uppercase;">Phone</p>
              <p style="margin:0 0 24px;color:#F5F1E8;font-size:16px;">{payload.phone}</p>

              <p style="margin:0 0 8px;color:#D4AF37;font-size:11px;letter-spacing:0.2em;text-transform:uppercase;">Subject / Restaurant</p>
              <p style="margin:0 0 24px;color:#F5F1E8;font-size:16px;">{subject}</p>

              <p style="margin:0 0 8px;color:#D4AF37;font-size:11px;letter-spacing:0.2em;text-transform:uppercase;">Message</p>
              <p style="margin:0;color:#F5F1E8;font-size:15px;line-height:1.6;white-space:pre-wrap;">{payload.message}</p>
            </td>
          </tr>
        </table>
      </body>
    </html>
    """


# ---------- Routes ----------
@api_router.get("/")
async def root():
    return {"message": "Houz & Affairs Hospitality API"}


@api_router.get("/health")
async def health():
    return {
        "status": "ok",
        "resend_configured": bool(RESEND_API_KEY),
        "recipient": CONTACT_RECIPIENT_EMAIL,
    }


@api_router.post("/contact")
async def create_contact_inquiry(payload: ContactInquiryCreate):
    inquiry = ContactInquiry(**payload.model_dump())
    doc = inquiry.model_dump()
    await db.contact_inquiries.insert_one(doc)

    email_sent = False
    email_error = None

    if RESEND_API_KEY:
        params = {
            "from": SENDER_EMAIL,
            "to": [CONTACT_RECIPIENT_EMAIL],
            "reply_to": payload.email,
            "subject": f"New Inquiry — {payload.subject or 'General'} — {payload.full_name}",
            "html": _build_html_email(payload),
        }
        try:
            await asyncio.to_thread(resend.Emails.send, params)
            email_sent = True
        except Exception as e:
            email_error = str(e)
            logger.error(f"Failed to send email via Resend: {e}")
    else:
        logger.warning("RESEND_API_KEY not configured — inquiry stored in DB only.")

    return {
        "status": "success",
        "id": inquiry.id,
        "email_sent": email_sent,
        "email_error": email_error,
    }


@api_router.get("/contact", response_model=List[ContactInquiry])
async def list_contact_inquiries():
    inquiries = await db.contact_inquiries.find({}, {"_id": 0}).sort("created_at", -1).to_list(500)
    return inquiries


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
