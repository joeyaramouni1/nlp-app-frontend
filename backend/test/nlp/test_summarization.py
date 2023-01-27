import pytest
from fastapi import HTTPException

from website.nlp import MIN_LENGTH, summarization

TEXT = "This is a long paragraph that needs summarization. It contains multiple sentences and ideas."


def test_summarization_valid_input():
    result = summarization(TEXT)
    assert isinstance(result, str)
    assert len(result) > 0


def test_summarization_short_input():
    text = "Short."
    with pytest.raises(HTTPException) as excinfo:
        result = summarization(text)
    assert excinfo.value.status_code == 400
    assert f"Paragraph must have {MIN_LENGTH} or more characters" in excinfo.value.detail


def test_summarization_non_string_input():
    text = 123
    with pytest.raises(HTTPException) as excinfo:
        result = summarization(text)
    assert excinfo.value.status_code == 400
    assert "Paragraph must be of type string" in excinfo.value.detail


