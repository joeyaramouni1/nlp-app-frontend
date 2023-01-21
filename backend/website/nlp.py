from summarizer import TransformerSummarizer
from transformers import pipeline
import speech_recognition as sr
from pydub import AudioSegment
import os
from werkzeug.utils import secure_filename
import re


MIN_LENGTH = 15
LENGTH_CONTEXT_THRESHOLD = 1e6
LENGTH_QUESTION_THRESHOLD = 1e2
ALLOWED_EXTENSIONS = {'mp4'}


def summarization(text: str) -> str:
    """
    Summarizes text using the GPT2-medium transformer model.

    Parameters:
        text (str): The text to be summarized.

    Returns:
        str: The summarized text.

    Raises:
        flash: If the number of characters in the text exceeds the threshold set by LENGTH_THRESHOLD.
    """
    if not isinstance(text, str):
        raise ValueError(f"Paragraph must be of type string")

    if len(text) < MIN_LENGTH:
        raise ValueError(f"Paragraph must have {MIN_LENGTH} or more characters")

    gpt2_model = TransformerSummarizer(transformer_type="GPT2", transformer_model_key="gpt2-medium")
    return "".join(gpt2_model(text, min_length=MIN_LENGTH))


def q_and_a(context: str, question: str) -> str:
    """
    This function uses the transformers library to perform question answering on a given context and question.

    Parameters:
        context (str): The context in which the question should be answered.
        question (str): The question that should be answered.

    Returns:
        str: The answer to the given question.

    Raises:
        flash: If the number of characters in the context is greater than the LENGTH_THRESHOLD.
    """

    if not isinstance(context, str) or not isinstance(question, str):
        raise ValueError(f"Paragraph and question must be of type string")

    if len(context) == 0 or len(context) > LENGTH_CONTEXT_THRESHOLD:
        raise ValueError(f"The paragraph must have minimum 1 and maximum {LENGTH_CONTEXT_THRESHOLD} characters")

    if len(question) == 0 or len(question) > LENGTH_QUESTION_THRESHOLD:
        raise ValueError(f"The question must have minimum 1 and maximum {LENGTH_QUESTION_THRESHOLD} characters")

    question_answering = pipeline("question-answering", model="distilbert-base-cased-distilled-squad")
    return question_answering(context=context, question=question)["answer"]


def allowed_file(filename: str) -> bool:
    """
    Check if the uploaded file is of a valid format.
    :param filename: The name of the file being uploaded.
    :return: True if the file is of a valid format, False otherwise.
    """
    match = re.search(r'\.([a-zA-Z0-9]+)$', filename)
    if match and match.group(1).lower() in ALLOWED_EXTENSIONS:
        return True
    return False


def video_to_text(file_name: str) -> str:
    """
    Convert the audio from the video file to text.
    :param file_name: The path of the video file.
    :return: The transcribed text from the video file.
    """
    # convert from mp4 --> wav
    audio = AudioSegment.from_file(file_name, format="mp4")
    audio.export(file_name, format="wav")

    # convert from wav --> text
    r = sr.Recognizer()
    with sr.AudioFile(file_name) as source:
        audio = r.record(source)
    text = r.recognize_google(audio)
    return(text)