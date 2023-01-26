from urllib import response

import jwt
from fastapi import APIRouter, Header, HTTPException, UploadFile

from website import response
from website.nlp import allowed_file, q_and_a, summarization, video_to_text_whisper
from website.request import AnswerRequest, SummarizeRequest

router = APIRouter()

SECRET = "secretkey"


@router.post("/summarize", status_code=200, response_model=response.SummarizeResponse)
def summarize(request: SummarizeRequest, Authorization: str = Header(None)):
    try:
        jwt.decode(Authorization, SECRET, algorithms=["HS256"])
    except (jwt.DecodeError, jwt.ExpiredSignatureError):
        raise HTTPException(status_code=401, detail="Please sign in.")

    input_text = request.input
    summary = summarization(input_text)
    return response.SummarizeResponse(summary=summary)


@router.post("/answer", status_code=200, response_model=response.AnswerResponse)
def answer(request: AnswerRequest, Authorization: str = Header(None)):
    try:
        jwt.decode(Authorization, SECRET, algorithms=["HS256"])
    except (jwt.DecodeError, jwt.ExpiredSignatureError):
        print("I am here")
        raise HTTPException(status_code=401, detail="Please sign in.")

    answer = q_and_a(request.text_input, request.question_input)
    return response.AnswerResponse(answer=answer)



# TODO should we use async?
# TODO use Pydantic to check the file type
@router.post("/upload")
def convert(file: UploadFile):
    if not file:
        return HTTPException(status_code=400, detail="No file part in the request")
    if not allowed_file(file.filename):
        return HTTPException(status_code=400, detail="Invalid file type")
    convert = video_to_text_whisper(file.file)
    return response.ConvertResponse(convert=convert)
