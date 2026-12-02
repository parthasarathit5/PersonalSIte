from contextlib import asynccontextmanager
import hmac
from fastapi import Depends, FastAPI, Header, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import inspect, text
from sqlalchemy.orm import Session

from .config import get_settings
from .database import Base, engine, get_db
from .models import ContactMessage
from .schemas import ContactCreate, ContactOut, ContactSubmitResponse, HealthResponse

settings = get_settings()


@asynccontextmanager
async def lifespan(_: FastAPI):
    Base.metadata.create_all(bind=engine)
    yield


app = FastAPI(
    title=settings.app_name,
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["*"],
)


@app.get("/", tags=["System"])
def root() -> dict[str, str]:
    return {
        "service": settings.app_name,
        "docs": "/docs",
        "health": "/api/v1/health",
    }


@app.get("/api/v1/health", response_model=HealthResponse, tags=["System"])
def health_check(db: Session = Depends(get_db)) -> HealthResponse:
    Base.metadata.create_all(bind=engine)
    db.execute(text("SELECT 1"))
    tables = inspect(engine).get_table_names()
    count = db.query(ContactMessage).count()
    return HealthResponse(
        status="ok",
        service=settings.app_name,
        database_dialect=engine.dialect.name,
        tables=tables,
        contact_messages_count=count,
    )


@app.post(
    "/api/v1/contact",
    response_model=ContactSubmitResponse,
    status_code=status.HTTP_201_CREATED,
    tags=["Contact"],
)
def submit_contact(payload: ContactCreate, db: Session = Depends(get_db)) -> ContactSubmitResponse:
    record = ContactMessage(
        name=payload.name.strip(),
        email=payload.email.strip(),
        subject=payload.subject.strip(),
        message=payload.message.strip(),
    )
    db.add(record)
    db.commit()
    db.refresh(record)

    return ContactSubmitResponse(
        delivered=True,
        id=record.id,
        message="Thank you for reaching out! Your message has been recorded.",
    )


@app.get("/api/v1/contact", response_model=list[ContactOut], tags=["Contact"])
def list_messages(
    x_admin_key: str = Header(default=""),
    db: Session = Depends(get_db),
) -> list[ContactMessage]:
    if not settings.admin_api_key or not hmac.compare_digest(x_admin_key, settings.admin_api_key):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or missing admin API key.",
        )

    return (
        db.query(ContactMessage)
        .order_by(ContactMessage.created_at.desc())
        .limit(100)
        .all()
    )
