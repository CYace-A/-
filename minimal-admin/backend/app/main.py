from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .database import engine, Base, SessionLocal
from .models import User
from .routers import auth, user
from .security import get_password_hash

app = FastAPI()

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 建表
Base.metadata.create_all(bind=engine)

# 👉 自动初始化 admin（解决你登录 500 的核心）
def init_admin():
    db = SessionLocal()

    admin = db.query(User).filter(User.username == "admin").first()

    if not admin:
        db.add(User(
            username="admin",
            hashed_password=get_password_hash("123456")
        ))
        db.commit()

    db.close()

init_admin()

# 路由
app.include_router(auth.router)
app.include_router(user.router)

@app.get("/")
def root():
    return {"message": "Minimal Admin API running"}