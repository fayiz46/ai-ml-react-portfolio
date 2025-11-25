# backend/app/services/sentiment_service.py
from app.core.model_loader import load_joblib
from nltk.sentiment import SentimentIntensityAnalyzer
import nltk

# If old code used NLTK VADER, we can use that quickly:
nltk.download('vader_lexicon', quiet=True)
sia = SentimentIntensityAnalyzer()

async def analyze_sentiment(text: str):
    # Using VADER quick score for demo
    scores = sia.polarity_scores(text)
    compound = scores["compound"]
    if compound >= 0.05:
        label = "positive"
    elif compound <= -0.05:
        label = "negative"
    else:
        label = "neutral"
    return {"sentiment": label, "scores": scores}
