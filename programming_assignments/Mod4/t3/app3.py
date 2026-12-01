import json

from flask import Flask, request

app = Flask(__name__)

with open("dictionary.json", "r", encoding="utf-8") as file:
    dictionary = json.load(file)
    
@app.route("/add")
def add_word():
    en = request.args.get("en")
    fi = request.args.get("fi")
    dictionary[en.lower()] = fi
    with open("dictionary.json", "w", encoding="utf-8") as file:
        json.dump(dictionary, file, ensure_ascii=False, indent=4)
    return {"English": en, "Finnish": fi}

@app.route("/translate/<string:word>")
def translate(word):
    key = word.lower()
    if key not in dictionary: 
        return {"error": "Word not found"}, 404
    return {"English": word, "Finnish": dictionary[key]}

@app.route("/words")
def get_words():
    return list(dictionary. keys())

if __name__ == "__main__":
    app.run(use_reloader=True, host = "127.0.0.1", port=3000)