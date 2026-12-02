from datetime import datetime, timezone
from enum import Enum
from typing import Optional
from uuid import uuid4

from pydantic import BaseModel, ConfigDict, Field, EmailStr


class FeedbackCategory(str, Enum):
    BUG = "bug"
    FEATURE_REQUEST = "feature_request"
    GENERAL_FEEDBACK = "general_feedback"
    UX = "ux"

class FeedbackCreate(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)
    category: FeedbackCategory.GENERAL_FEEDBACK
    rating: Optional[int] = Field(default=None, ge=1, le=5)
    message: str = Field(..., min_length=1, max_length=2000)
    email: Optional[EmailStr] = Field(default=None, max_length=320)

class FeedbackRecord(BaseModel):
    id: str
    category: FeedbackCategory
    rating: Optional[int]
    message: str
    email: Optional[EmailStr]
    created_at: datetime

class FeedbackResponse(BaseModel):
    id: str
    status: str = "accepted"
    created_at: datetime

def build_record(payload: FeedbackCreate) -> FeedbackRecord:
    return FeedbackRecord(
        id=str(uuid4()),
        category=payload.category,
        rating=payload.rating,
        message=payload.message,
        email=payload.email,
        created_at=datetime.now(timezone.utc),
    )
