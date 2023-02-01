from fastapi import HTTPException
from pydantic import BaseModel, validator

# summarization
MIN_LENGTH = 15
# q and a
LENGTH_CONTEXT_THRESHOLD = int(1e6)
LENGTH_QUESTION_THRESHOLD = int(1e2)


class SummarizeRequest(BaseModel):
    input: str

    @validator("input")
    def validate_input(cls, v):  # noqa
        if len(v) < MIN_LENGTH:
            raise HTTPException(status_code=400, detail=(f"Input must have at least {MIN_LENGTH} characters"))
        return v


class AnswerRequest(BaseModel):
    text_input: str
    question_input: str

    @validator("text_input")
    def text_input_validator(cls, v):  # noqa
        if len(v) == 0 or len(v) >= LENGTH_CONTEXT_THRESHOLD:
            raise HTTPException(
                status_code=400, detail=(f"text_input must be between 0 and {LENGTH_CONTEXT_THRESHOLD} exclusive")
            )
        return v

    @validator("question_input")
    def question_input_validator(cls, v):  # noqa
        if len(v) == 0 or len(v) >= LENGTH_QUESTION_THRESHOLD:
            raise HTTPException(
                status_code=400, detail=(f"question_input must be between 0 and {LENGTH_QUESTION_THRESHOLD} exclusive")
            )
        return v
