from sqlalchemy.orm import Session
from app.models.filter import UserFilter
from app.schemas.filter import FilterCreate

def save_filter(db: Session, user_id: int, payload: FilterCreate):
    """
    user_id + filter_name で UPSERT
    """

    # ① 既存フィルタ検索
    existing = (
        db.query(UserFilter)
        .filter(
            UserFilter.user_id == user_id,
            UserFilter.filter_name == payload.filter_name,
        )
        .first()
    )

    filter_data = payload.filters.model_dump()

    if existing:
        # ② UPDATE
        for key, value in filter_data.items():
            setattr(existing, key, value)

        db.commit()
        db.refresh(existing)
        return {
            "status": "updated",
            "filter_id": existing.id,
        }

    else:
        # ③ INSERT
        new_filter = UserFilter(
            user_id=user_id,
            filter_name=payload.filter_name,
            **filter_data,
        )
        db.add(new_filter)
        db.commit()
        db.refresh(new_filter)
        return {
            "status": "created",
            "filter_id": new_filter.id,
        }
