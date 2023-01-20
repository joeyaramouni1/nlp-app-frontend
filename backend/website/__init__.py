import secrets

from flask import Flask


def create_app():
    app = Flask(__name__, static_folder="static")
    app.secret_key = secrets.token_hex(32)

    from .views import views

    app.register_blueprint(views, url_prefix="/")

    return app
