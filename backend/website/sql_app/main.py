from fastapi import Depends, HTTPException, APIRouter
from sqlalchemy.orm import Session
from passlib.hash import pbkdf2_sha256
import jwt

from . import crud, models, schemas
from .database import SessionLocal, engine

# TODO store in env variable
SECRET = "secretkey"

models.Base.metadata.create_all(bind=engine)

auth = APIRouter()


# Dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@auth.post("/users/")
def create_user(user: schemas.UserCreate, db: Session = Depends(get_db)):
    db_user = crud.get_user_by_email(db, email=user.email)
    if db_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    db_user = crud.create_user(db=db, user=user)
    # Create a JWT token
    token = jwt.encode({"username": db_user.email}, SECRET, algorithm="HS256")
    return {"status": "success", "token": token}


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


@auth.post("/users/login/")
def login_user(user_login: schemas.UserLogin, db: Session = Depends(get_db)):
    db_user = crud.get_user_by_email(db, email=user_login.email)
    if db_user is None:
        raise HTTPException(status_code=404, detail="User not found")
    elif not pbkdf2_sha256.verify(user_login.password, db_user.hashed_password):
        raise HTTPException(status_code=404, detail="Password is incorrect")
    # Create a JWT token
    token = jwt.encode({"username": db_user.email}, SECRET, algorithm="HS256")
    return {"status": "success", "token": token}
    

@auth.post("/users/{user_id}/items/", response_model=schemas.Item)
def create_item_for_user(
    user_id: int, item: schemas.ItemCreate, db: Session = Depends(get_db)
):
    return crud.create_user_item(db=db, item=item, user_id=user_id)


@auth.get("/items/", response_model=list[schemas.Item])
def read_items(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    items = crud.get_items(db, skip=skip, limit=limit)
    return items