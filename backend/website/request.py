from pydantic import BaseModel


class SummarizeRequest(BaseModel):
    input: str


class AnswerRequest(BaseModel):
    text_input: str
    question_input: str
