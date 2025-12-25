# app/services/product_analysis_service.py
from app.ai.analyzer import analyze_ingredients
from app.db.session import db
from app.db.models import ProductAnalysis

def analyze_and_save(product_id: int, raw_text: str):
    result = analyze_ingredients(raw_text)

    analysis = ProductAnalysis(
        product_id=product_id,
        raw_text=result["raw_text"],
        **{k: v for k, v in result.items() if k != "raw_text"}
    )

    db.add(analysis)
    db.commit()
