from pydantic import BaseModel
from fastapi import UploadFile


class Summarize(BaseModel):
    input: str


class Answer(BaseModel):
    textInput: str
    questionInput: str



