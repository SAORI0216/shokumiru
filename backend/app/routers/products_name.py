from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from app.core.database import SessionLocal
from app.schemas.product_search import ProductResponse
from app.services.product_search_service import search_products_by_name


router = APIRouter(
    prefix="/products",
    tags=["products"]
)

# ① DB接続管理をFastAPIに任せる
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# ② APIの役割だけをここに残す
@router.get("", response_model=list[ProductResponse])
def search_products(
    name: str = Query(..., description="商品名キーワード"),
    db: Session = Depends(get_db)
):
    return search_products_by_name(db, name)

