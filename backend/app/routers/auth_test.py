from fastapi import APIRouter, Depends
from app.auth.dependencies import get_current_user
from app.models.user import User

router = APIRouter(
    prefix="/auth-test",
    tags=["auth-test"],
)

@router.get("/me")
def read_me(current_user: User =Depends(get_current_user)):
    return {
        "id": current_user.id,
        "firebase_uid": current_user.firebase_uid,
    }
