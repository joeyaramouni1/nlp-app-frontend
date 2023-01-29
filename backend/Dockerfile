FROM python:3.9.4

WORKDIR /app

COPY ./requirements.txt /app/requirements.txt

RUN apt-get update && apt-get install -y ffmpeg

RUN pip install -r requirements.txt

COPY . . 

EXPOSE 8000

RUN apt-get clean
RUN rm -rf /var/lib/apt/lists/*

CMD ["uvicorn", "main:app", "--host=0.0.0.0", "--reload"]


 