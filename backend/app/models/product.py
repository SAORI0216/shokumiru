from sqlalchemy import Column, Integer, String, DateTime, ForeignKey, Text, Boolean
from sqlalchemy.sql import func
from app.core.database import Base
from sqlalchemy.orm import relationship


class Product(Base):
    __tablename__ = "products"

    id = Column(Integer, primary_key=True, index=True)
    product_name = Column(String,nullable=False)
    category_id = Column(Integer, ForeignKey("categories.id"), nullable=False)
    created_at = Column(DateTime, server_default=func.now(), nullable=False)
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now(), nullable=False)

    image = relationship(
        "ProductImage",
        back_populates="product",
        uselist=False,
        cascade="all, delete-orphan"
    )
    ingredients = relationship(
        "ProductIngredient",
        back_populates="product",
        uselist=False,
        cascade="all, delete-orphan"
    )
    tags = relationship(
        "ProductTag",
        back_populates="product",
        uselist=False,
        cascade="all, delete-orphan"
    )

class ProductImage(Base):
    __tablename__ = "product_images"

    id = Column(Integer, primary_key=True, index=True)
    product_id = Column(Integer, ForeignKey("products.id"), nullable=False, unique=True)
    front_image_url = Column(Text, nullable=True)
    back_image_url = Column(Text, nullable=True)

    product = relationship(
        "Product",
        back_populates="image"
    )

class ProductIngredient(Base):
    __tablename__ = "product_ingredients"

    id = Column(Integer, primary_key=True, index=True)
    product_id = Column(Integer, ForeignKey("products.id"), nullable=False,unique=True)
    ingredients_text = Column(Text, nullable=True)
    nutrition_text = Column(Text, nullable=True)
    ai_summary = Column(Text, nullable=True)

    product = relationship(
        "Product",
        back_populates="ingredients"
    )
