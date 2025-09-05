from fastapi import FastAPI, Request
from pydantic import BaseModel
from pyngrok import ngrok
from transformers import pipeline


app = FastAPI()
summarizer = pipeline("summarization", model = "facebook/bart-large-cnn")

class TextInput(BaseModel):
    text: str

@app.post("/summarize")
def summarize(input : TextInput):
    print("yahya")
    summary = summarizer(input.text, max_length = 120, min_length = 120, do_sample=False)
    return {"summary":summary[0]["summary_text"]}

