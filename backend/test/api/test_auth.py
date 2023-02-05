from unittest.mock import MagicMock

import pytest
from fastapi.testclient import TestClient

from main import app
from website.routers import auth
from website.routers.auth import create_access_token, pbkdf2_sha256
from website.sql_app import crud, models, schemas

client = TestClient(app)


@pytest.fixture()
def new_user():
    user_data = {"email": "test@example.com", "password": "@Password1", "confirm_password": "@Password1"}
    return schemas.UserCreate(**user_data)


@pytest.fixture()
def existing_user():
    user_data = {"email": "test@example.com", "password": "@Password1"}
    return schemas.UserLogin(**user_data)


# user stored in db
@pytest.fixture()
def existing_user_db():
    user_data = {"hashed_password": "@Password1"}
    return models.User(**user_data)


@pytest.fixture()
def new_token():
    data = {"user_name": "test_user"}
    return create_access_token(data)


def test_create_user_valid_input(monkeypatch, new_user, new_token):
    monkeypatch.setattr(crud, "get_user_by_email", MagicMock(return_value=False))
    monkeypatch.setattr(crud, "create_user", MagicMock(return_value=new_user))
    monkeypatch.setattr(auth, "create_access_token", MagicMock(return_value=new_token))
    response = client.post("/users/signup/", json=new_user.dict())
    assert response.status_code == 200
    assert response.json() == {"token": new_token}


def test_create_user_invalid_input(monkeypatch, new_user, new_token):
    monkeypatch.setattr(crud, "get_user_by_email", MagicMock(return_value=True))
    monkeypatch.setattr(crud, "create_user", MagicMock(return_value=new_user))
    monkeypatch.setattr(auth, "create_access_token", MagicMock(return_value=new_token))
    response = client.post("/users/signup/", json=new_user.dict())
    assert response.status_code == 400
    assert response.json() == {"detail": "Email already registered"}


def test_login_user_valid_input(monkeypatch, existing_user, existing_user_db, new_token):
    monkeypatch.setattr(crud, "get_user_by_email", MagicMock(return_value=existing_user_db))
    monkeypatch.setattr(pbkdf2_sha256, "verify", MagicMock(return_value=True))
    monkeypatch.setattr(auth, "create_access_token", MagicMock(return_value=new_token))
    response = client.post("/users/login/", json=existing_user.dict())
    assert response.status_code == 200
    assert response.json() == {"token": new_token}


def test_login_user_invalid_input(monkeypatch, existing_user):
    monkeypatch.setattr(crud, "get_user_by_email", MagicMock(return_value=None))
    response = client.post("/users/login/", json=existing_user.dict())
    assert response.status_code == 404
    assert response.json() == {"detail": "User not found"}
