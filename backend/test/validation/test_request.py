import pytest
from fastapi import HTTPException

from website.request import (
    LENGTH_CONTEXT_THRESHOLD,
    LENGTH_QUESTION_THRESHOLD,
    MIN_LENGTH,
    AnswerRequest,
    SummarizeRequest,
)


def test_summarize_valid_input():
    request = SummarizeRequest(input="a" * MIN_LENGTH)
    assert request.input == "a" * MIN_LENGTH


def test_summarize_invalid_input():
    with pytest.raises(HTTPException) as excinfo:
        SummarizeRequest(input="a" * (MIN_LENGTH - 1))

    assert str(excinfo.value.detail) == f"Input must have at least {MIN_LENGTH} characters"


def test_answer_text_input_validator_valid():
    text_input = "This is a valid text input string"
    ar = AnswerRequest(text_input=text_input, question_input="This is a test question input")
    assert ar.text_input == text_input


def test_answer_text_input_validator_invalid():
    text_input = "a" * (LENGTH_CONTEXT_THRESHOLD + 1)
    with pytest.raises(HTTPException) as exception:
        AnswerRequest(text_input=text_input, question_input="This is a test question input")
    assert str(exception.value.detail) == (f"text_input must be between 0 and {LENGTH_CONTEXT_THRESHOLD} exclusive")


def test_answer_question_input_validator_valid():
    question_input = "This is a valid question input string"
    ar = AnswerRequest(text_input="This is a test text input", question_input=question_input)
    assert ar.question_input == question_input


def test_question_input_validator_invalid():
    question_input = "a" * (LENGTH_QUESTION_THRESHOLD + 1)
    with pytest.raises(HTTPException) as exception:
        AnswerRequest(text_input="This is a test text input", question_input=question_input)
    assert str(exception.value.detail) == (
        f"question_input must be between 0 and {LENGTH_QUESTION_THRESHOLD} exclusive"
    )
