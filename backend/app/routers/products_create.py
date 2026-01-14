from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.auth.dependencies import get_current_user
from app.models.user import User

from app.models.product import Product
from app.models.product import ProductIngredient
from app.models.product import ProductImage
from app.models.user_product import UserProduct

from app.schemas.products_create import ProductCreateRequest
from app.ai.service import analyze_and_save_product_tags
from app.core.redis import get_redis

router = APIRouter(prefix="/products", tags=["products"])

@router.post("")
async def create_product(
    body: ProductCreateRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    try:
        # products
        product = Product(
            product_name=body.product_name,
            category_id=body.category_id,
        )
        db.add(product)
        db.flush()

        # user_products
        user_product = UserProduct(
            user_id=current_user.id,
            product_id=product.id,
        )
        db.add(user_product)

        # product_images
        image = ProductImage(
            product_id=product.id,
            front_image_url=body.images.front,
            back_image_url=body.images.back,
        )
        db.add(image)

        # product_ingredients
        ingredient = ProductIngredient(
            product_id=product.id,
            ingredients_text=body.ingredients_text,
            nutrition_text=body.nutrition_text,
        )
        db.add(ingredient)
        db.flush()

        # 自動AI解析
        analyze_and_save_product_tags(
            db=db,
            product_id=product.id,
        )
        db.commit()

        # キャッシュ削除
        try:
            redis = get_redis()
            pattern = f"category:{body.category_id}:products:filter:*"
            keys = await redis.keys(pattern)
            if keys:
                await redis.delete(*keys)
        except Exception as e:
            print("Cache delete failed:", e)

        return {"id": product.id}

    except Exception as e:
        db.rollback()
        print(e)
        raise HTTPException(
            status_code=500,
            detail="Product creation failed"
        )