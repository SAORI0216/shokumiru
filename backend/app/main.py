from fastapi import FastAPI
from app.routers import products_create, products_ai
from fastapi.middleware.cors import CORSMiddleware
from app.routers import category
from app.routers import products
from app.routers import products_name   # ← かほり追加
from app.routers import ocr
from app.routers import filter as filter_router
from app.routers import ai
from app.core.firebase import initialize_firebase
from app.routers import auth
from app.routers import stripe
from app.routers import my_products
from fastapi.openapi.utils import get_openapi
from redis.asyncio import Redis
import os
from app.core import redis as redis_module



app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/status")
def status():
    return {"status": "ok"}

@app.on_event("startup")
async def startup_event():
    # Firebase初期化
    initialize_firebase()

    #Redis初期化
    redis_module.redis = Redis(
        host=os.getenv("REDIS_HOST","redis"),
        port=int(os.getenv("REDIS_PORT", 6379)),
        decode_responses=True,
    )
    try:
        await redis_module.redis.ping()
        print("✅ Redis connected")
    except Exception as e:
        print("❌ Redis connection failed:", e)

def custom_openapi():
    if app.openapi_schema:
        return app.openapi_schema

    openapi_schema = get_openapi(
        title="成分かんたん比較アプリ「しょくみる」 API",
        version="1.0.0",
        description="Firebase Auth付きAPI",
        routes=app.routes,
    )

    openapi_schema["components"]["securitySchemes"] = {
        "BearerAuth": {
            "type": "http",
            "scheme": "bearer",
            "bearerFormat": "JWT",
        }
    }

    app.openapi_schema = openapi_schema
    return app.openapi_schema


app.openapi = custom_openapi

@app.on_event("shutdown")
async def shutdown():
    if redis_module.redis:
        await redis_module.redis.close()

app.include_router(products_create.router)
app.include_router(products_ai.router)
app.include_router(category.router)
app.include_router(products.router)
app.include_router(products_name.router)   # ← かほり追加
app.include_router(ocr.router)
app.include_router(filter_router.router)
app.include_router(auth.router)
app.include_router(ai.router)
app.include_router(stripe.router)
app.include_router(my_products.router)

