from sqlalchemy import Column, Integer,String,Boolean,DateTime
from sqlalchemy.sql import func
from app.core.database import Base
from sqlalchemy.orm import relationship

class User(Base):
    __tablename__ = "users"

    id = Column(Integer,primary_key=True,index=True)
    firebase_uid = Column(String(128), unique=True, nullable=False, index=True)
    is_premium = Column(Boolean, nullable=False, server_default="false")
    created_at = Column(DateTime, server_default=func.now(), nullable=False)
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now(), nullable=False)
