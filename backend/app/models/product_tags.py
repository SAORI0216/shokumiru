from sqlalchemy import Column, Integer, Boolean, ForeignKey
from app.core.database import Base
from sqlalchemy.orm import relationship

class ProductTag(Base):
    __tablename__ = "product_tags"

    id = Column(Integer, primary_key=True, index=True)
    product_id = Column(Integer, ForeignKey("products.id"), nullable=False, unique=True)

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

    avoidance_sodium_nitrite = Column(Boolean, nullable=False)
    avoidance_artificial_sweeteners = Column(Boolean, nullable=False)
    avoidance_synthetic_colorings = Column(Boolean, nullable=False)
    avoidance_preservatives = Column(Boolean, nullable=False)

    product = relationship(
        "Product",
        back_populates="tags"
    )
