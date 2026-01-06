from fastapi import APIRouter, UploadFile, File

router = APIRouter(prefix="/ai", tags=["ocr"])

@router.post("/ocr")
async def ocr(image: UploadFile = File(...)):
    # TODO: 本物のOCRは後で
    return {
        "name": "仮の商品名",
        "category": "加工食品",
        "ingredients_text": "小麦粉、牛肉、玉ねぎ、食塩"
    }
