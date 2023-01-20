from flask import Blueprint, request

from .nlp import summarization, q_and_a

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
