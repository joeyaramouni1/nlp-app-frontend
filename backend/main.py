from fastapi import FastAPI

from website.routers import routers
from website.sql_app import main

app = FastAPI()

app.include_router(main.auth)
app.include_router(routers.router)
