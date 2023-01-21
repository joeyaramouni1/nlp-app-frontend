from fastapi import FastAPI
from website.routers import routers

app = FastAPI()
app.include_router(routers.router)



