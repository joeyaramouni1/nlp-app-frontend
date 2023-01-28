import os
import re

import speech_recognition as sr
import whisper
from fastapi import HTTPException
from pydub import AudioSegment
from pydub.utils import make_chunks
from summarizer import TransformerSummarizer
from transformers import pipeline

# summarization
MIN_LENGTH = 15
# q and a
LENGTH_CONTEXT_THRESHOLD = int(1e6)
LENGTH_QUESTION_THRESHOLD = int(1e2)
# video to text conversion
CHUNK_LENGTH_MS = 50_000
SILENT_LENGTH_MS = 10
ALLOWED_EXTENSION = "mp4"
CONVERTED_EXTENSION = "mp4"
CONVERTED_FILE_PATH = f"website/audio_file/audio.{CONVERTED_EXTENSION}"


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
        raise HTTPException(status_code=400, detail=f"Paragraph must be of type string")

    if len(text) < MIN_LENGTH:
        raise HTTPException(status_code=400, detail=f"Paragraph must have {int(MIN_LENGTH)} or more characters")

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
        raise HTTPException(status_code=400, detail=f"Paragraph and question must be of type string")

    if len(context) == 0 or len(context) > LENGTH_CONTEXT_THRESHOLD:
        raise HTTPException(
            status_code=400,
            detail=f"The paragraph must have minimum 1 and maximum {int(LENGTH_CONTEXT_THRESHOLD)} characters",
        )

    if len(question) == 0 or len(question) > LENGTH_QUESTION_THRESHOLD:
        raise HTTPException(
            status_code=400,
            detail=f"The question must have minimum 1 and maximum {int(LENGTH_QUESTION_THRESHOLD)} characters",
        )

    question_answering = pipeline("question-answering", model="distilbert-base-cased-distilled-squad")
    return question_answering(context=context, question=question)["answer"]


def allowed_file(filename: str) -> bool:
    """
    Check if the uploaded file is of a valid format.
    :param filename: The name of the file being uploaded.
    :return: True if the file is of a valid format, False otherwise.
    """
    match = re.search(r"\.([a-zA-Z0-9]+)$", filename)
    if match and match.group(1).lower() == ALLOWED_EXTENSION:
        return True
    return False


def video_to_text_whisper(file) -> str:
    """
    Convert the audio from the video file to text using the whisper library.
    :param file: The video file.
    :return: The transcribed text from the video file.
    """
    if not allowed_file(file.filename):
        raise HTTPException(status_code=400, detail="Invalid file type")
    # convert from mp4 --> wav
    audio = AudioSegment.from_file(file.file, format=ALLOWED_EXTENSION)
    audio.export(CONVERTED_FILE_PATH, format=CONVERTED_EXTENSION)
    model = whisper.load_model("base")
    result = model.transcribe(CONVERTED_FILE_PATH, fp16=False)
    # Delete the temporary wav file
    os.remove(CONVERTED_FILE_PATH)
    return result["text"]
