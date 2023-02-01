import os
import re
import shutil
from cgitb import html
from typing import List

import pandas as pd
import whisper
from fastapi import HTTPException
from ktrain.text import SimpleQA
from pydub import AudioSegment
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
INDEXDIR = "ktrain"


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
        raise HTTPException(status_code=400, detail="Paragraph must be of type string")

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
        raise HTTPException(status_code=400, detail="Paragraph and question must be of type string")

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


class KTrain(SimpleQA):
    def answers2df(self, answers: List[str]) -> pd.DataFrame:
        dfdata = []
        for a in answers:
            answer_text = a["answer"]
            snippet_html = (
                "<div>"
                + a["sentence_beginning"]
                + " <font color='green'>"
                + a["answer"]
                + "</font> "
                + a["sentence_end"]
                + "</div>"
            )
            confidence = a["confidence"]
            doc_key = a["reference"]
            dfdata.append([answer_text, snippet_html, confidence, doc_key])
        df = pd.DataFrame(
            dfdata,
            columns=["Candidate Answer", "Context", "Confidence", "Document Reference"],
        )
        if "\t" in answers[0]["reference"]:
            df["Document Reference"] = df["Document Reference"].apply(
                lambda x: '<a href="{}" target="_blank">{}</a>'.format(x.split("\t")[1], x.split("\t")[0])
            )
        return df

    def answers2html(self, answers: List[str]) -> html:
        if not answers:
            return
        df = self.answers2df(answers)

        return df.to_html(render_links=True, escape=False)


def q_and_a_ktrain(context: str, question: str) -> str:
    if os.path.isdir(INDEXDIR):
        shutil.rmtree(INDEXDIR)
    # TODO we do not want to reindex when the input text did not change
    KTrain.initialize_index(INDEXDIR)
    KTrain.index_from_list(
        [context], INDEXDIR, commit_every=len([context]), multisegment=True, procs=4, breakup_docs=True
    )
    qa = KTrain(INDEXDIR)
    answers = qa.ask(question)
    shutil.rmtree(INDEXDIR)
    answer_html = qa.answers2html(answers)
    print(answer_html)
    return answer_html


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
