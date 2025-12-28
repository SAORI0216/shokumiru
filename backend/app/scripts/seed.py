from app.core.database import SessionLocal
from app.scripts.seed_categories import seed_categories
from app.scripts.seed_products import seed_products
from app.scripts.seed_product_images import seed_product_images
from app.scripts.seed_product_ingredients import seed_product_ingredients
from app.scripts.seed_product_tags import seed_product_tags
from app.scripts.seed_users import seed_users
from app.scripts.seed_user_products import seed_user_products
from app.scripts.seed_user_filters import seed_user_filters

def run():
    db = SessionLocal()
    try:
        seed_categories(db)
        seed_products(db)
        seed_product_images(db)
        seed_product_ingredients(db)
        seed_product_tags(db)
        seed_users(db)
        seed_user_products(db)
        seed_user_filters(db)

    finally:
        db.close()

if __name__ == "__main__":
    run()