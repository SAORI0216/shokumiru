from sqlalchemy.orm import Session
from app.models.user import User
from app.models.filter import UserFilter

def seed_user_filters(db: Session):
    user = db.query(User).filter(
        User.firebase_uid == "test-user-001"
    ).first()

    if not user:
        print("⚠️ 対象ユーザーが見つかりません")
        return
    
    filters_data = [
        {
            "filter_name": "母",
            "egg": False,
            "milk": True,
            "wheat": False,
            "peanut": False,
            "vegan": False,
            "glutenfree": False,
        },
        {
            "filter_name": "ミルちゃん",
            "egg": True,
            "milk": True,
            "wheat": False,
            "peanut": True,
            "vegan": False,
            "glutenfree": False,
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