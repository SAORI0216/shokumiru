import os
import stripe
from fastapi import APIRouter

router = APIRouter()

stripe_secret_key = os.environ.get("STRIPE_SECRET_KEY")

if not stripe_secret_key:
    raise RuntimeError("STRIPE_SECRET_KEY is not set")

stripe.api_key = stripe_secret_key

@router.post("/create-checkout-session")
def create_checkout_session():
    session = stripe.checkout.Session.create(
        payment_method_types=["card"],
        mode="payment",
        line_items=[
            {
                "price_data":{
                    "currency":"jpy",
                    "product_data":{
                        "name":"プレミアム会員"
                    },
                    "unit_amount": 550
                },
                "quantity": 1,
            }
        ],
        success_url="http://localhost:3000/premium?success=true",
        cancel_url="http://localhost:3000/premium?cancel=true",

    )
    return {"url": session.url}
