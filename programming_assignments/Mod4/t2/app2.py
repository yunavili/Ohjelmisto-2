import json

from flask import Flask, jsonify

app = Flask(__name__)

with open("dictionary.json", "r", encoding="utf-8") as file:
    dictionary = json.load(file)

@app.route("/translate/<string:word>")
def translate(word):
    key = word.lower()
    if key not in dictionary:
        return jsonify({"error": "Word not found"} ), 404

    return jsonify({
        "English": word,
        "Finnish": dictionary[key]
    })

@app.route("/words")

def get_words():
    return jsonify(list(dictionary.keys()))

if __name__ == "__main__":
    app.run(use_reloader=True, host = "127.0.0.1", port=3000)
