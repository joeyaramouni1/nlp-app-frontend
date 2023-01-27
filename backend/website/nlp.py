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


def video_to_text_sr(file) -> str:
    # convert from mp4 --> wav
    audio = AudioSegment.from_file(file, format="mp4")
    audio.export(CONVERTED_FILE_PATH, format="wav")

    # convert from wav --> text
    r = sr.Recognizer()
    with sr.AudioFile(CONVERTED_FILE_PATH) as source:
        audio = r.record(source)
    text = r.recognize_google(audio)
    return text


def video_to_text_sr_chunks(file):
    # convert mp4 to wav
    audio = AudioSegment.from_file(file, format=ALLOWED_EXTENSION)
    audio.export(CONVERTED_FILE_PATH, format="wav")

    audio = AudioSegment.from_wav(CONVERTED_FILE_PATH)
    text = ""
    chunks = make_chunks(audio, chunk_length=CHUNK_LENGTH_MS)
    try:
        os.mkdir("audio_chunks")
    except (FileExistsError):
        pass
    os.chdir("audio_chunks")

    i = 0
    for chunk in chunks:
        chunk_silent = AudioSegment.silent(duration=SILENT_LENGTH_MS)
        audio_chunk = chunk_silent + chunk + chunk_silent
        print("saving chunk{0}.wav".format(i))
        audio_chunk.export("./chunk{0}.wav".format(i), bitrate="192k", format="wav")
        filename = "chunk" + str(i) + ".wav"
        print("Processing chunk " + str(i))
        file = filename
        r = sr.Recognizer()
        with sr.AudioFile(file) as source:
            r.adjust_for_ambient_noise(source)
            audio_listened = r.listen(source)
        try:
            # try converting it to text
            rec = r.recognize_google(audio_listened)
            # write the output to the file.
            text += rec + "."
        except sr.UnknownValueError:
            print("Could not understand audio")
        except sr.RequestError:
            print("Could not request results. check your internet connection")
        i += 1
    os.chdir("..")
    return text
