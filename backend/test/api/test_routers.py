import json
from unittest.mock import MagicMock

from fastapi.testclient import TestClient

from main import app
from website.nlp import LENGTH_QUESTION_THRESHOLD, MIN_LENGTH
from website.routers import routers

client = TestClient(app)


def test_summarize_valid_input(monkeypatch):
    monkeypatch.setattr(routers, "check_token_validity", MagicMock(return_value=True))
    response = client.post(
        "/summarize",
        headers={"authorization": "valid_token"},
        json={"input": "This is some long input text that needs to be summarized."},
    )
    assert response.status_code == 200
    response_data = json.loads(response.content)
    assert "summary" in response_data
    summary = response_data["summary"]
    assert type(summary) == str
    assert len(summary)


def test_summarize_invalid_input(monkeypatch):
    monkeypatch.setattr(routers, "check_token_validity", MagicMock(return_value=True))
    response = client.post("/summarize", headers={"authorization": "valid_token"}, json={"input": "hi"})
    assert response.status_code == 400
    assert response.json() == {"detail": f"Paragraph must have {int(MIN_LENGTH)} or more characters"}


def test_answer_valid_input(monkeypatch):
    monkeypatch.setattr(routers, "check_token_validity", MagicMock(return_value=True))
    response = client.post(
        "/answer",
        headers={"authorization": "valid_token"},
        json={
            "text_input": "This is some long input text that needs the be answered",
            "question_input": "This is the quesion",
        },
    )
    assert response.status_code == 200
    response_data = json.loads(response.content)
    assert "answer" in response_data
    summary = response_data["answer"]
    assert isinstance(summary, str)
    assert len(summary)


def test_answer_invalid_input(monkeypatch):
    monkeypatch.setattr(routers, "check_token_validity", MagicMock(return_value=True))
    response = client.post(
        "/answer",
        headers={"authorization": "valid_token"},
        json={"text_input": "This is some long input text that needs the be answered", "question_input": ""},
    )
    assert response.status_code == 400
    assert response.json() == {
        "detail": f"The question must have minimum 1 and maximum {int(LENGTH_QUESTION_THRESHOLD)} characters"
    }
