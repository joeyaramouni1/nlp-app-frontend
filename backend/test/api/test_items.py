from unittest.mock import MagicMock

import pytest
from fastapi.testclient import TestClient

from main import app
from website.routers import items
from website.sql_app import crud, models, schemas

client = TestClient(app)


@pytest.fixture
def new_item():
    user_item_create = {"title": "abc", "description": "abc"}
    return schemas.ItemCreate(**user_item_create)


# user stored in db
@pytest.fixture()
def existing_user_db():
    user_data = {"hashed_password": "@Password1"}
    return models.User(**user_data)


def test_create_item_for_user(monkeypatch, existing_user_db, new_item):
    monkeypatch.setattr(items, "check_token_validity", MagicMock(return_value=True))
    monkeypatch.setattr(crud, "create_user_item", MagicMock(return_value=True))
    response = client.post(f"/users/{existing_user_db.id}/items/", json=new_item.dict())
    assert response.status_code == 200
