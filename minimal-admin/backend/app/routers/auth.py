from fastapi import APIRouter, HTTPException
from sqlalchemy.orm import Session

from .. import schemas, models
from ..database import SessionLocal
from ..security import verify_password, create_access_token

router = APIRouter(prefix="/api/auth", tags=["auth"])

@router.post("/login", response_model=schemas.Token)
def login(user_data: schemas.UserLogin):
    db: Session = SessionLocal()

    user = db.query(models.User).filter(
        models.User.username == user_data.username
    ).first()

    if not user:
        raise HTTPException(status_code=400, detail="用户不存在")

    if not verify_password(user_data.password, user.hashed_password):
        raise HTTPException(status_code=400, detail="密码错误")

    token = create_access_token({"sub": user.username})

    return {
        "access_token": token,
        "token_type": "bearer"
    }