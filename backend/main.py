from fastapi import FastAPI

from website.routers import routers
from website.sql_app import auth

app = FastAPI()

app.include_router(auth.auth)
app.include_router(routers.router)
