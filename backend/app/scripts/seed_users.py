from sqlalchemy.orm import Session
from app.models.user import User

def seed_users(db: Session):
    users_data = [
        {
            "firebase_uid":"YrsBHvJHRDcn4f0tQUXOxTTkQDY2",
            "is_premium":False,
        },
        {
            "firebase_uid":"KyDiz2GfNUW5ua4zARc7lqDYOXB2",
            "is_premium":False,
        },
    ]

    created = 0
    skipped = 0

    for data in users_data:
        exist = db.query(User).filter(
            User.firebase_uid == data["firebase_uid"]
        ).first()

        if exist:
            skipped += 1
            continue

        user = User(
            firebase_uid=data["firebase_uid"],
            is_premium=data["is_premium"],
        )
        db.add(user)
        created += 1

    if created > 0:
        db.commit()

    print(f"✅ users 追加: {created} 件 / スキップ: {skipped} 件")