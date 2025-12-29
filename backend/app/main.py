from fastapi import FastAPI
from app.api import products_ai

app = FastAPI()

@app.get("/status")
def status():
    return {"status": "ok"}

app.include_router(products_ai.router)