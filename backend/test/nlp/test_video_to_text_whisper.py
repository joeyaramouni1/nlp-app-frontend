import os
import pytest
from fastapi import HTTPException, UploadFile

from website.nlp import video_to_text_whisper, allowed_file


VALID_FILE_PATH = "website/audio_file/test_video.mp4"
INVALID_FILE_PATH = "website/audio_file/test_incorrect_input.rtf"


def test_allowed_file():
    # Test valid file format
    filename = "test_video.mp4"
    assert allowed_file(filename) == True

    # Test invalid file format
    filename = "test_video.avi"
    assert allowed_file(filename) == False

    # Test valid file format with uppercase extension
    filename = "test_video.MP4"
    assert allowed_file(filename) == True

    # Test file without extension
    filename = "test_video"
    assert allowed_file(filename) == False


def test_video_to_text_whisper_valid_input():
    # Test valid input
    file = open(VALID_FILE_PATH, "rb")
    result = video_to_text_whisper(UploadFile(file=file, filename=os.path.split(VALID_FILE_PATH)[1]))
    assert isinstance(result, str)
    assert len(result) > 0
 

def test_video_to_text_whisper_invalid_input():  
    # Test invalid file type
    file = open(INVALID_FILE_PATH, "rb")
    with pytest.raises(HTTPException) as excinfo:
        video_to_text_whisper(UploadFile(file=file, filename=os.path.split(INVALID_FILE_PATH)[1]))
    assert excinfo.value.status_code == 400
    assert "Invalid file type" in excinfo.value.detail

