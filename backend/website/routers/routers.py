from urllib import response

import jwt
from fastapi import APIRouter, Header, HTTPException, UploadFile

from website import response
from website.nlp import q_and_a, summarization, video_to_text_whisper
from website.request import AnswerRequest, SummarizeRequest

router = APIRouter()

SECRET = "secretkey"


def check_token_validity(authorization: str = Header(None)) -> None:
    try:
        jwt.decode(authorization, SECRET, algorithms=["HS256"])
    except (jwt.DecodeError, jwt.ExpiredSignatureError):
        raise HTTPException(status_code=401, detail="Please sign in.")


@router.post("/summarize", status_code=200, response_model=response.SummarizeResponse)
def summarize(request: SummarizeRequest, authorization: str = Header(None)):
    check_token_validity(authorization)
    input_text = request.input
    summary = summarization(input_text)
    return response.SummarizeResponse(summary=summary)


@router.post("/answer", status_code=200, response_model=response.AnswerResponse)
def answer(request: AnswerRequest, authorization: str = Header(None)):
    check_token_validity(authorization)
    answer = q_and_a(request.text_input, request.question_input)
    return response.AnswerResponse(answer=answer)


# TODO should we use async?
# TODO use Pydantic to check the file type
@router.post("/upload", status_code=200, response_model=response.ConvertResponse)
def convert(file: UploadFile, authorization: str = Header(None)):
    check_token_validity(authorization)
    convert = video_to_text_whisper(file)
    return response.ConvertResponse(convert=convert)
