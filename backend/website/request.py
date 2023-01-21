from pydantic import BaseModel


class Summarize(BaseModel):
    input: str


class Answer(BaseModel):
    text_input: str
    question_input: str
