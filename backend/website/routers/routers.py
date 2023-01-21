from fastapi import APIRouter, UploadFile

from website.nlp import allowed_file, q_and_a, summarization, video_to_text
from website.request import Answer, Summarize

router = APIRouter()


@router.post("/summarize")
def summarize(request: Summarize):
    input_text = request.input
    summary = summarization(input_text)
    return {"summary": [summary]}


@router.post("/answer")
def answer(request: Answer):
    answer = q_and_a(request.text_input, request.question_input)
    return {"answer": [answer]}


# TODO should we use async?
@router.post("/upload")
def convert(file: UploadFile):
    # check if the post request has the file part
    if not file:
        return {"error": "No file part in the request"}
    if not allowed_file(file.filename):
        return {"error": "Invalid file type"}
    text = video_to_text(file.file)
    return {"text": [text]}
