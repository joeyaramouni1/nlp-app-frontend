from flask import Blueprint, request

from .nlp import summarization

views = Blueprint("views", __name__)



@views.route("/summarize", methods=["POST", "GET"])
def summarize():
    input_text = request.json["input"]
    summary = summarization(input_text)
    return {"members": [summary]}


