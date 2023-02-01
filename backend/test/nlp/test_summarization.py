from website.nlp import summarization

TEXT = "This is a long paragraph that needs summarization. It contains multiple sentences and ideas."


def test_summarization_valid_input():
    result = summarization(TEXT)
    assert isinstance(result, str)
    assert len(result) > 0
