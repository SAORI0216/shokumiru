from sqlalchemy.orm import Session
from app.models.user import User
from app.models.filter import UserFilter

def seed_user_filters(db: Session):
    user = db.query(User).filter(
        User.firebase_uid == "KyDiz2GfNUW5ua4zARc7lqDYOXB2"
    ).first()

    if not user:
        print("⚠️ 対象ユーザーが見つかりません")
        return
    
    filters_data = [
        {
            "filter_name": "母",
            "milk": True,
            "wheat": True,
            "low_calorie":True,
        },
        {
            "filter_name": "ミル",
            "egg": True,
            "peanut": True,
            "high_protein": True,
        },
    ]

    created = 0
    skipped = 0

    for data in filters_data:
        exists = db.query(UserFilter).filter(
            UserFilter.user_id == user.id,
            UserFilter.filter_name == data["filter_name"]
        ).first()

        if exists:
            skipped += 1
            continue

        filter_obj = UserFilter(
            user_id=user.id,
            **data
        )

        db.add(filter_obj)
        created += 1

    if created > 0:
        db.commit()

    print(f"✅ user_filters 追加: {created} 件 / スキップ: {skipped} 件")