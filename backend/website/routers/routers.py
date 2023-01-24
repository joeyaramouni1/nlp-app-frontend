from urllib import response
from fastapi import APIRouter, UploadFile, HTTPException, Header

from website.nlp import allowed_file, q_and_a, summarization, video_to_text_whisper
from website.request import AnswerRequest, SummarizeRequest
from website import response
import jwt

router = APIRouter()

SECRET = "secretkey"


@router.post("/summarize", status_code=200, response_model = response.SummarizeResponse)
def summarize(request: SummarizeRequest, Authorization: str = Header(None)):
    try:
        jwt.decode(Authorization, SECRET, algorithms=["HS256"])
    except (jwt.DecodeError, jwt.ExpiredSignatureError):
        raise HTTPException(status_code=401, detail="Please sign in.")

    try:
        input_text = request.input
        summary = summarization(input_text)
        return response.SummarizeResponse(summary=summary)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=f"{e}")


@router.post("/answer", status_code=200, response_model = response.AnswerResponse)
def answer(request: AnswerRequest, Authorization: str = Header(None)):
    try:
        jwt.decode(Authorization, SECRET, algorithms=["HS256"])
    except (jwt.DecodeError, jwt.ExpiredSignatureError):
        raise HTTPException(status_code=401, detail="Please sign in.")

    try:
        answer = q_and_a(request.text_input, request.question_input)
        return response.AnswerResponse(answer=answer)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=f"{e}")


# TODO should we use async?
# TODO use Pydantic to check the file type
@router.post("/upload")
def convert(file: UploadFile):
    # check if the post request has the file part
    if not file:
        return {"error": "No file part in the request"}
    if not allowed_file(file.filename):
        return {"error": "Invalid file type"}
    convert = video_to_text_whisper(file.file)
    return response.ConvertResponse(convert=convert)
