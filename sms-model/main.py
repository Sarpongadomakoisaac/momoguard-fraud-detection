import os
import pandas as pd
from flask import Flask, request, jsonify
from flask_cors import CORS
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import Pipeline

app = Flask(__name__)
CORS(app)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
data = pd.read_csv(os.path.join(BASE_DIR, "data.csv"))

model = Pipeline([
    ("tfidf", TfidfVectorizer()),
    ("clf", LogisticRegression(max_iter=1000))
])
model.fit(data["text"], data["label"])

@app.route("/")
def home():
    return jsonify({"status": "MoMoGuard API is running"})

@app.route("/predict", methods=["POST"])
def predict():
    body = request.get_json(force=True)
    sms = body.get("text") or body.get("message") or body.get("sms") or ""
    if not sms.strip():
        return jsonify({"error": "Please paste an SMS first"}), 400
    prediction = model.predict([sms])[0]
    probabilities = model.predict_proba([sms])[0]
    classes = list(model.classes_)
    fraud_probability = float(probabilities[classes.index("fraud")])
    confidence = float(max(probabilities))
    return jsonify({
        "prediction": prediction,
        "result": prediction,
        "label": prediction,
        "is_fraud": prediction == "fraud",
        "confidence": round(confidence * 100, 2),
        "fraud_probability": round(fraud_probability * 100, 2)
    })

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port)
