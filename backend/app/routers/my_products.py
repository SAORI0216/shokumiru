from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.schemas.my_products import MyProductsResponse
from app.services.user_products_service import get_products_by_user
from app.auth.dependencies import get_current_user
from app.models.user import User

from fastapi import Security
from fastapi.security import HTTPAuthorizationCredentials
from app.auth.dependencies import security


router = APIRouter(prefix="/users/me", tags=["my-products"])


@router.get("/products", 
    response_model=MyProductsResponse,
)
def get_my_products(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    products = get_products_by_user(
        db=db,
        user_id=current_user.id,
    )
    return {"products": products}