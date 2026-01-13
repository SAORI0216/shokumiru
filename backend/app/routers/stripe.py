import os
import stripe
from fastapi import APIRouter

router = APIRouter()

stripe_secret_key = os.environ.get("STRIPE_SECRET_KEY")

if not stripe_secret_key:
    raise RuntimeError("STRIPE_SECRET_KEY is not set")

stripe.api_key = stripe_secret_key

PRICE_ID = "price_1Sp76wBb44lIRc1wFST8jyV9"

@router.post("/create-checkout-session")
def create_checkout_session():
    session = stripe.checkout.Session.create(
        payment_method_types=["card"],
        mode="subscription",
        line_items=[
            {
                "price": PRICE_ID,
                "quantity": 1,
            }
        ],
        success_url="http://localhost:3000/success",
        cancel_url="http://localhost:3000/cancel",

    )
    return {"url": session.url}
