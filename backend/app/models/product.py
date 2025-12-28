from sqlalchemy import Column, Integer, String, DateTime, ForeignKey, Text, Boolean
from sqlalchemy.sql import func
from app.core.database import Base

class Product(Base):
    __tablename__ = "products"

    id = Column(Integer, primary_key=True, index=True)
    product_name = Column(String,nullable=False)
    category_id = Column(Integer, ForeignKey("categories.id"), nullable=False)
    created_at = Column(DateTime, server_default=func.now(), nullable=False)
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now(), nullable=False)

class ProductImage(Base):
    __tablename__ = "product_images"

    id = Column(Integer, primary_key=True, index=True)
    product_id = Column(Integer, ForeignKey("products.id"), nullable=False)
    front_image_url = Column(Text, nullable=True)
    back_image_url = Column(Text, nullable=True)

class ProductIngredient(Base):
    __tablename__ = "product_ingredients"

    id = Column(Integer, primary_key=True, index=True)
    product_id = Column(Integer, ForeignKey("products.id"), nullable=False)
    ingredients_text = Column(Text, nullable=True)
    nutrition_text = Column(Text, nullable=True)

class ProductTag(Base):
    __tablename__ = "product_tags"

    id = Column(Integer, primary_key=True, index=True)
    product_id = Column(Integer, ForeignKey("products.id"), nullable=False)

    allergen_egg = Column(Boolean, nullable=False, server_default="false")
    allergen_milk = Column(Boolean, nullable=False, server_default="false")
    allergen_wheat = Column(Boolean, nullable=False, server_default="false")
    allergen_buckwheat = Column(Boolean, nullable=False, server_default="false")
    allergen_peanut = Column(Boolean, nullable=False, server_default="false")
    allergen_walnut = Column(Boolean, nullable=False, server_default="false")
    allergen_shrimp = Column(Boolean, nullable=False, server_default="false")
    allergen_crab = Column(Boolean, nullable=False, server_default="false")

    restriction_vegan = Column(Boolean, nullable=False, server_default="false")
    restriction_glutenfree = Column(Boolean, nullable=False, server_default="false")

    nutrient_low_carb = Column(Boolean, nullable=False, server_default="false")
    nutrient_low_fat = Column(Boolean, nullable=False, server_default="false")
    nutrient_high_protein = Column(Boolean, nullable=False, server_default="false")
    nutrient_low_calorie = Column(Boolean, nullable=False, server_default="false")

    avoidance_sodium_nitrite = Column(Boolean, nullable=False, server_default="true")
    avoidance_artificial_sweeteners = Column(Boolean, nullable=False, server_default="true")
    avoidance_synthetic_colorings = Column(Boolean, nullable=False, server_default="true")
    avoidance_preservatives = Column(Boolean, nullable=False, server_default="true")