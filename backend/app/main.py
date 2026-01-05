from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api import products_ai
from app.routers import category
from app.routers import products
from app.routers import products_name   # ← かほり追加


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

app.include_router(products_ai.router)
app.include_router(category.router)
app.include_router(products.router)
app.include_router(products_name.router)   # ← かほり追加
