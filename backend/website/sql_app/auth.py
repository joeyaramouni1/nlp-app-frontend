from datetime import datetime, timedelta
from typing import Union

import jwt
from fastapi import APIRouter, Depends, Header, HTTPException
from fastapi.responses import JSONResponse
from passlib.hash import pbkdf2_sha256
from sqlalchemy.orm import Session

from website.routers.routers import check_token_validity

from . import crud, models, schemas
from .database import SessionLocal, engine

# TODO store in env variable
SECRET_KEY = "secretkey"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 100_000

models.Base.metadata.create_all(bind=engine)

auth = APIRouter()


# Dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def create_access_token(data: dict, expires_delta: Union[timedelta, None] = None):
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=15)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt


@auth.post("/users/signup/", status_code=200, response_model=schemas.TokenData)
def create_user(user: schemas.UserCreate, db: Session = Depends(get_db)):
    db_user = crud.get_user_by_email(db, email=user.email)
    if db_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    db_user = crud.create_user(db=db, user=user)
    # Create a JWT token
    token = create_access_token(
        data={"sub": db_user.email},
        expires_delta=timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES),
    )
    return {"token": token}


@auth.post("/users/login/", status_code=200, response_model=schemas.TokenData)
def login_user(user_login: schemas.UserLogin, db: Session = Depends(get_db)):
    db_user = crud.get_user_by_email(db, email=user_login.email)
    if db_user is None:
        raise HTTPException(status_code=404, detail="User not found")
    elif not pbkdf2_sha256.verify(user_login.password, db_user.hashed_password):
        raise HTTPException(status_code=404, detail="Password is incorrect")
    # Create a JWT token
    token = create_access_token(
        data={"sub": db_user.id},
        expires_delta=timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES),
    )
    return {"token": token}


@auth.post("/users/{user_id}/items/")
def create_item_for_user(
    user_id: int, item: schemas.ItemCreate, db: Session = Depends(get_db), authorization: str = Header(None)
):
    check_token_validity(authorization)
    return crud.create_user_item(db=db, item=item, user_id=user_id)


@auth.get("/users/{user_id}/items/")
def extract_items_for_user(user_id: int, db: Session = Depends(get_db), authorization: str = Header(None)):
    check_token_validity(authorization)
    user = db.query(models.User).filter(models.User.id == user_id).first()
    items_list = [item.to_dict() for item in user.items]
    return JSONResponse(content=items_list)


@auth.get("/users/", response_model=list[schemas.User])
def read_users(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    users = crud.get_users(db, skip=skip, limit=limit)
    return users


@auth.get("/users/{user_id}", response_model=schemas.User)
def read_user(user_id: int, db: Session = Depends(get_db)):
    db_user = crud.get_user(db, user_id=user_id)
    if db_user is None:
        raise HTTPException(status_code=404, detail="User not found")
    return db_user


@auth.get("/items/", response_model=list[schemas.Item])
def read_items(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    items = crud.get_items(db, skip=skip, limit=limit)
    return items
