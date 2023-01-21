SOURCE_OBJECTS= main.py website

format.black:
	black ${SOURCE_OBJECTS}
format.isort:
	isort --atomic ${SOURCE_OBJECTS}
format: format.isort format.black

lints.format.check:
	black --check ${SOURCE_OBJECTS}
	isort --check-only ${SOURCE_OBJECTS}
lints.flake8:
	flake8 --ignore=DAR,E203,W503 ${SOURCE_OBJECTS}
lints.flake8.strict:
	flake8 ${SOURCE_OBJECTS}
lints.mypy:
	mypy ${SOURCE_OBJECTS}
lints.pylint:
	pylint --rcfile pyproject.toml  ${SOURCE_OBJECTS}
lints: lints.flake8 lints.format.check
lints.strict: lints lints.pylint lints.flake8.strict lints.mypy