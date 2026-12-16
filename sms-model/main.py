import streamlit as st
import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression

# Load and train model
data = pd.read_csv("data.csv")
vectorizer = TfidfVectorizer()
X = vectorizer.fit_transform(data["text"])
model = LogisticRegression()
model.fit(X, data["label"])

# App design
st.set_page_config(page_title="MoMoGuard - Ghana MoMo Fraud Detector")
st.title("🛡️ MoMoGuard")
st.write("Paste any MTN / Telecel / AirtelTigo MoMo SMS to check if e be fraud.")

sms = st.text_area("Paste SMS here:", placeholder="Example: Congratulations! You have won GHC 5000, send your PIN...")

if st.button("Check SMS"):
    if sms.strip() == "":
        st.warning("Please paste an SMS first.")
    else:
        vec = vectorizer.transform([sms])
        result = model.predict(vec)[0]
        if result == "fraud":
            st.error("⚠️ FRAUD / SPAM DETECTED! Do NOT send your PIN!")
            st.write("This message looks like scam. Delete am, do not click any link.")
        else:
            st.success("✅ LEGIT / SAFE")
            st.write("This message looks like real MoMo message.")