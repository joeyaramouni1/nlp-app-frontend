import pytest
from fastapi import HTTPException

from website.nlp import LENGTH_CONTEXT_THRESHOLD, LENGTH_QUESTION_THRESHOLD, q_and_a

CONTEXT = "This is a context for the question answering test"
QUESTION = "What is the context for this test?"


def test_q_and_a_valid_inputs():
    response = q_and_a(CONTEXT, QUESTION)
    assert isinstance(response, str)
    assert len(response) > 0


def test_q_and_a_empty_context():
    with pytest.raises(HTTPException) as e:
        q_and_a("", QUESTION)
    assert e.value.status_code == 400
    assert e.value.detail == f"The paragraph must have minimum 1 and maximum {LENGTH_CONTEXT_THRESHOLD} characters"


def test_q_and_a_empty_question():
    with pytest.raises(HTTPException) as e:
        q_and_a(CONTEXT, "")
    assert e.value.status_code == 400
    assert e.value.detail == f"The question must have minimum 1 and maximum {LENGTH_QUESTION_THRESHOLD} characters"


def test_q_and_a_long_context():
    with pytest.raises(HTTPException) as e:
        q_and_a("A " * (int(LENGTH_CONTEXT_THRESHOLD) + 10), QUESTION)
    assert e.value.status_code == 400
    assert e.value.detail == f"The paragraph must have minimum 1 and maximum {LENGTH_CONTEXT_THRESHOLD} characters"


def test_q_and_a_long_question():
    with pytest.raises(HTTPException) as e:
        q_and_a(CONTEXT, "A " * (int(LENGTH_QUESTION_THRESHOLD) + 1))
    assert e.value.status_code == 400
    assert e.value.detail == f"The question must have minimum 1 and maximum {LENGTH_QUESTION_THRESHOLD} characters"


def test_q_and_a_invalid_input_type():
    with pytest.raises(HTTPException) as e:
        q_and_a(123, QUESTION)
    assert e.value.status_code == 400
    assert e.value.detail == "Paragraph and question must be of type string"
