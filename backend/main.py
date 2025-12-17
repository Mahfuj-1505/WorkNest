from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware, 
    allow_origins = ["http://localhost:5173"],
    allow_credentials = True, 
    allow_methods= ["*"], 
    allow_headers= ["*"],
)

@app.get("/")
def root():
    return {
        "message" : "Backend is running successfully"
    }

@app.get("/api/test")
def test_api():
    return {
        "status" : "OK", 
        "message" : "Hello from fastapi"
    }

