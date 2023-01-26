from urllib import response

import jwt
from fastapi import APIRouter, Header, HTTPException, UploadFile

from website import response
from website.nlp import allowed_file, q_and_a, summarization, video_to_text_whisper
from website.request import AnswerRequest, SummarizeRequest
from typing import Optional

router = APIRouter()

SECRET = "secretkey"


def check_token_validity(Authorization: str = Header(None)) -> None:
    try:
        jwt.decode(Authorization, SECRET, algorithms=["HS256"])
    except (jwt.DecodeError, jwt.ExpiredSignatureError):
        raise HTTPException(status_code=401, detail="Please sign in.")


@router.post("/summarize", status_code=200, response_model=response.SummarizeResponse)
def summarize(request: SummarizeRequest, Authorization: str = Header(None)):
    check_token_validity(Authorization)
    input_text = request.input
    summary = summarization(input_text)
    return response.SummarizeResponse(summary=summary)


@router.post("/answer", status_code=200, response_model=response.AnswerResponse)
def answer(request: AnswerRequest, Authorization: str = Header(None)):
    check_token_validity(Authorization)
    answer = q_and_a(request.text_input, request.question_input)
    return response.AnswerResponse(answer=answer)



# TODO should we use async?
# TODO use Pydantic to check the file type
@router.post("/upload", status_code=200, response_model=response.ConvertResponse)
def convert(file: UploadFile, Authorization: str = Header(None)):
    check_token_validity(Authorization)
    convert = video_to_text_whisper(file)
    return response.ConvertResponse(convert=convert)
