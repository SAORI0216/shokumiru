# app/models/product_tags.py

from sqlalchemy import Column, Integer, Boolean, ForeignKey
from app.core.database import Base
from sqlalchemy.orm import relationship

class ProductTag(Base):
    __tablename__ = "product_tags"
    __table_args__ = {"extend_existing": True}

    id = Column(Integer, primary_key=True, index=True)
    product_id = Column(Integer, ForeignKey("products.id"), nullable=False, unique=True)

    allergen_egg = Column(Boolean, nullable=False)
    allergen_milk = Column(Boolean, nullable=False)
    allergen_wheat = Column(Boolean, nullable=False)
    allergen_buckwheat = Column(Boolean, nullable=False)
    allergen_peanut = Column(Boolean, nullable=False)
    allergen_walnut = Column(Boolean, nullable=False)
    allergen_shrimp = Column(Boolean, nullable=False)
    allergen_crab = Column(Boolean, nullable=False)

    restriction_vegan = Column(Boolean, nullable=False)
    restriction_glutenfree = Column(Boolean, nullable=False)

    nutrient_low_carb = Column(Boolean, nullable=False)
    nutrient_low_fat = Column(Boolean, nullable=False)
    nutrient_high_protein = Column(Boolean, nullable=False)
    nutrient_low_calorie = Column(Boolean, nullable=False)

    avoidance_sodium_nitrite = Column(Boolean, nullable=False)
    avoidance_artificial_sweeteners = Column(Boolean, nullable=False)
    avoidance_synthetic_colorings = Column(Boolean, nullable=False)
    avoidance_preservatives = Column(Boolean, nullable=False)

    product = relationship(
        "Product",
        back_populates="tags"
    )