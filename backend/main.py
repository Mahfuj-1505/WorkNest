from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import users_collection
from models import User

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/test")
async def test_api():
    return {"message": "Backend + MongoDB connected 🚀"}

# 🔹 Insert user (test)
@app.post("/users")
async def create_user(user: User):
    user_dict = user.dict()
    result = await users_collection.insert_one(user_dict)
    return {
        "message": "User created",
        "user_id": str(result.inserted_id)
    }

# 🔹 Get all users (test)
@app.get("/users")
async def get_users():
    users = []
    async for user in users_collection.find({}, {"password": 0}):
        user["_id"] = str(user["_id"])
        users.append(user)
    return users