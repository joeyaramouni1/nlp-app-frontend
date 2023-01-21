from flask import Blueprint, request

import speech_recognition as sr
from werkzeug.utils import secure_filename
import os

from .nlp import summarization, q_and_a, video_to_text, allowed_file

views = Blueprint("views", __name__)



@views.route("/summarize", methods=["GET", "POST"])
def summarize():
    input_text = request.json["input"]
    summary = summarization(input_text)
    return {"summary": [summary]}


@views.route("/answer", methods=["GET", "POST"])
def answer():
    input_text = request.json["textInput"]
    input_question = request.json["questionInput"]
    answer = q_and_a(input_text, input_question)
    return {"answer": [answer]}


@views.route("/upload", methods=["POST"])
def convert():
    # check if the post request has the file part
    if 'file' not in request.files:
        return {"error": "No file part in the request"}
    file = request.files['file']
    if file.filename == '':
        return {"error": "No selected file"}
    if file and allowed_file(file.filename):
        filename = secure_filename(file.filename)
        file.save(os.path.join("website/videos/", filename))
    text = video_to_text(f"website/videos/{file.filename}")
    return {"text": [text]}



    