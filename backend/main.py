from fastapi import FastAPI
from starlette.middleware.cors import CORSMiddleware

from website.routers import routers
from website.sql_app import auth

app = FastAPI()

origins = [
    "http://localhost:3000",
]
# FIXME learn about security and update the below
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.auth)
app.include_router(routers.router)
