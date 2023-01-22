from fastapi import APIRouter, UploadFile

from website.nlp import allowed_file, q_and_a, summarization, video_to_text_whisper
from website.request import AnswerRequest, SummarizeRequest
from website.response import AnswerResponse, ConvertResponse, SummarizeResponse

router = APIRouter()


@router.post("/summarize")
def summarize(request: SummarizeRequest):
    input_text = request.input
    summary = summarization(input_text)
    return SummarizeResponse(summary=summary)


@router.post("/answer")
def answer(request: AnswerRequest):
    answer = q_and_a(request.text_input, request.question_input)
    return AnswerResponse(answer=answer)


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
    return ConvertResponse(convert=convert)
