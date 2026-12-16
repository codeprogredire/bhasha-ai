from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from model import chain

app = FastAPI()
app.add_middleware(CORSMiddleware, allow_origins=["http://localhost:5173","http://127.0.0.1:5173"], allow_methods=["*"], allow_headers=["*"])

class TextRequest(BaseModel):
    text: str

@app.post("/")
async def translate(data: TextRequest):
    translated_text = await chain.ainvoke({"text":data.text})
    return {"translated_text": translated_text.content}
    