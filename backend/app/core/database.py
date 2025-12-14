from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base
from sqlalchemy.engine import URL
import os

DATABASE_URL = os.getenv("DATABASE_URL")

# SQLAlchemy エンジン作成
engine = create_engine(
    DATABASE_URL,
    echo=True,          # SQLログを表示（開発中は便利）
)

# セッション作成
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Baseクラス
Base = declarative_base()


# DB接続を取得する関数（FastAPIの依存性注入で使用）
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
