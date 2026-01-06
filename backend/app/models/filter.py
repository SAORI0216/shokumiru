from sqlalchemy import Column, Integer,String,Boolean,ForeignKey
from app.core.database import Base
from sqlalchemy.orm import relationship

class UserFilter(Base):
    __tablename__ = "user_filters"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    filter_name = Column(String(255), nullable=False)

    egg = Column(Boolean, nullable=False, server_default="false")
    milk = Column(Boolean, nullable=False, server_default="false")
    wheat = Column(Boolean, nullable=False, server_default="false")
    buckwheat = Column(Boolean, nullable=False, server_default="false")
    peanut = Column(Boolean, nullable=False, server_default="false")
    walnut = Column(Boolean, nullable=False, server_default="false")
    shrimp = Column(Boolean, nullable=False, server_default="false")
    crab = Column(Boolean, nullable=False, server_default="false")
    vegan = Column(Boolean, nullable=False, server_default="false")
    glutenfree = Column(Boolean, nullable=False, server_default="false")
    low_carb = Column(Boolean, nullable=False, server_default="false")
    low_fat = Column(Boolean, nullable=False, server_default="false")
    high_protein = Column(Boolean, nullable=False, server_default="false")
    low_calorie = Column(Boolean, nullable=False, server_default="false")
    sodium_nitrite = Column(Boolean, nullable=False, server_default="true")
    artificial_sweeteners = Column(Boolean, nullable=False, server_default="true")
    synthetic_colorings = Column(Boolean, nullable=False, server_default="true")
    preservatives = Column(Boolean, nullable=False, server_default="true")

     # User とのリレーション（既存 users モデル前提）
    user = relationship("User", back_populates="filters")