from sqlalchemy.orm import Session
from app.models.user import User
from app.models.user_product import UserProduct
from app.models.product import Product

def seed_user_products(db: Session):
    user = db.query(User).filter(
        User.firebase_uid == "test-user-001"
    ).first()

    product = db.query(Product).filter(
        Product.product_name == "美味しい無添加レトルトカレー"
    ).first()

    if not user or not product:
        print("⚠️ user または product が見つかりません")
        return
    
    exist = db.query(UserProduct).filter(
        UserProduct.user_id == user.id,
        UserProduct.product_id ==product.id,
    ).first()

    if exist:
        print("⚠️ user_products はすでに存在するためスキップします")
        return
    
    record = UserProduct(
        user_id=user.id,
        product_id=product.id,
    )

    db.add(record)
    db.commit()

    print("✅ user_products を 1 件シードしました")