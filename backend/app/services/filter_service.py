from sqlalchemy.orm import Session
from app.models.filter import UserFilter
from app.schemas.filter import FilterCreate

FILTER_FIELDS = [
    "egg",
    "milk",
    "wheat",
    "buckwheat",
    "peanut",
    "walnut",
    "shrimp",
    "crab",
    "vegan",
    "glutenfree",
    "low_carb",
    "low_fat",
    "high_protein",
    "low_calorie",
    "sodium_nitrite",
    "artificial_sweeteners",
    "synthetic_colorings",
    "preservatives",
]


def get_user_filters(db: Session, user_id: int):
    user_filters = (
        db.query(UserFilter)
        .filter(UserFilter.user_id == user_id)
        .all()
    )

    result = []

    for uf in user_filters:
        filters_dict = {
            field: getattr(uf, field)
            for field in FILTER_FIELDS
        }

        result.append({
            "id": uf.id,
            "filter_name": uf.filter_name,
            "filters": filters_dict,
        })

    return result


def save_filter(db: Session, user_id: int, payload: FilterCreate):
    """
    id があれば UPDATE
    id がなければ INSERT
    """

    filter_data = payload.filters.model_dump()

    # =========================
    # UPDATE
    # =========================
    if payload.id is not None:
        existing = (
            db.query(UserFilter)
            .filter(
                UserFilter.id == payload.id,
                UserFilter.user_id == user_id,
            )
            .first()
        )

        if not existing:
            # FastAPI的には ValueError より HTTPException がベター
            from fastapi import HTTPException
            raise HTTPException(status_code=404, detail="Filter not found")

        existing.filter_name = payload.filter_name

        for key, value in filter_data.items():
            setattr(existing, key, value)

        db.commit()
        db.refresh(existing)

        return {
            "status": "updated",
            "filter_id": existing.id,
        }

    # =========================
    # INSERT
    # =========================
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

