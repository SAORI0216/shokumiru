import firebase_admin
from firebase_admin import credentials
import os


def initialize_firebase():
    if firebase_admin._apps:
        return

    cred = credentials.Certificate(
        os.environ["FIREBASE_SERVICE_ACCOUNT_KEY_PATH"]
    )

    firebase_admin.initialize_app(cred)
