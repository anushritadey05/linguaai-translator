from flask import Flask, request, jsonify
from flask_cors import CORS
from deep_translator import GoogleTranslator

app = Flask(__name__)

CORS(app, resources={r"/*": {"origins": "*"}})

@app.route("/")
def home():
    return "Backend is running"

@app.route("/translate", methods=["POST"])
def translate_text():

    data = request.json

    text = data.get("text")
    target = data.get("target")

    translated = GoogleTranslator(
        source='auto',
        target=target
    ).translate(text)

    return jsonify({
        "translated_text": translated
    })

if __name__ == "__main__":
    app.run(debug=True)