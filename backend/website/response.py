from pydantic import BaseModel
from typing import Optional


class SummarizeResponse(BaseModel):
    summary: Optional[str]


class AnswerResponse(BaseModel):
    answer: Optional[str]


class ConvertResponse(BaseModel):
    convert: Optional[str]
