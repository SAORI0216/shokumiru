from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.services.category_service import get_products_by_category_with_filter
from app.util.cache import get_cache,set_cache

router = APIRouter(prefix="/categories", tags=["categories"])

@router.get("/{category_id}/products")
async def get_products(
    category_id: int,
    filter_id: int | None = Query(None),
    db: Session = Depends(get_db),
):
    #キャッシュキー作成
    filter_key = filter_id if filter_id is not None else "none"
    cache_key = f"category:{category_id}:products:filter:{filter_key}"

    #Redisを先に見る
    cached = await get_cache(cache_key)
    if cached:
        return cached
    
    #なければDBからとってくる
    products = get_products_by_category_with_filter(
        db=db,
        category_id=category_id,
        filter_id=filter_id,
    )
    
    #Redisに保存（５分間）
    await set_cache(cache_key,products,ttl=300)

    return products
