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
def startup_event():
    initialize_firebase()

app.include_router(products_create.router)
app.include_router(products_ai.router)
app.include_router(category.router)
app.include_router(products.router)
app.include_router(products_name.router)   # ← かほり追加
app.include_router(ocr.router)
app.include_router(products_ingredients.router)
app.include_router(filter_router.router)
app.include_router(auth_test.router)
app.include_router(auth.router)
app.include_router(ai.router)
