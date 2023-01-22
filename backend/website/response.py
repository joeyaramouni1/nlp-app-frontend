from typing import Optional

from pydantic import BaseModel


class SummarizeResponse(BaseModel):
    summary: Optional[str]


class AnswerResponse(BaseModel):
    answer: Optional[str]


class ConvertResponse(BaseModel):
    convert: Optional[str]
