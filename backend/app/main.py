from fastapi import FastAPI
from app.routers import products_create, products_ai

app = FastAPI()

@app.get("/status")
def status():
    return {"status": "ok"}


app.include_router(products_create.router)
app.include_router(products_ai.router)