from website.nlp import q_and_a

CONTEXT = "This is a context for the question answering test"
QUESTION = "What is the context for this test?"


def test_q_and_a_valid_inputs():
    response = q_and_a(CONTEXT, QUESTION)
    assert isinstance(response, str)
    assert len(response) > 0
