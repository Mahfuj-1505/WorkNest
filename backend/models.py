from pydantic import BaseModel, Field

class User(BaseModel):
    username: str
    password: str

class UserInDB(User):
    id: str | None = Field(default=None)