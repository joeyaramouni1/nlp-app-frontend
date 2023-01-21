from pydantic import BaseModel


class Summarize(BaseModel):
    input: str


class Answer(BaseModel):
    textInput: str
    questionInput: str



