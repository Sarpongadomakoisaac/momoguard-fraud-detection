import pandas as pd
import joblib
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline
from sklearn.model_selection import train_test_split

data = pd.read_csv("data.csv")

X_train, X_test, y_train, y_test = train_test_split(
    data["text"], data["label"],
    test_size=0.2, random_state=42, stratify=data["label"]
)

pipe = make_pipeline(TfidfVectorizer(), LogisticRegression(max_iter=1000))
pipe.fit(X_train, y_train)
print("Accuracy on test messages:", round(pipe.score(X_test, y_test), 3))

pipe.fit(data["text"], data["label"])
joblib.dump(pipe, "model.joblib")
print("Saved model.joblib")