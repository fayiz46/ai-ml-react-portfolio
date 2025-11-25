# backend/app/services/news_service.py
from app.core.model_loader import load_joblib

# If you had a Naive Bayes model + vectorizer saved (e.g., nb_model.pkl, vectorizer.pkl)
NB_MODEL = "nb_model.pkl"       # move this to backend/models/
VECTORIZER = "vectorizer.pkl"

_model = None
_vector = None

def get_model_and_vectorizer():
    global _model, _vector
    if _model is None:
        _model = load_joblib(NB_MODEL)
    if _vector is None:
        _vector = load_joblib(VECTORIZER)
    return _model, _vector

async def classify_news(text: str):
    model, vectorizer = get_model_and_vectorizer()
    vect = vectorizer.transform([text])
    pred = model.predict(vect)[0]
    return {"category": pred}
