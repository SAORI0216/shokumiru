from sqlalchemy.orm import Session
from app.models.user import User

def get_user_by_firebase_uid(db: Session, firebase_uid: str):
    return db.query(User).filter(User.firebase_uid == firebase_uid).first()

def create_user(db: Session, firebase_uid: str):
    user = User(firebase_uid=firebase_uid,)
    db.add(user)
    db.commit()
    db.refresh(user)
    return user