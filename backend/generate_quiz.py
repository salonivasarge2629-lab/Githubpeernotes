import spacy
import random
import sys
import json

# ✅ Load the English NLP model (make sure it's installed)
try:
    nlp = spacy.load("en_core_web_sm")
except OSError:
    print("Downloading language model for spaCy (en_core_web_sm)...")
    from spacy.cli import download
    download("en_core_web_sm")
    nlp = spacy.load("en_core_web_sm")

def generate_quiz(text, num_questions=3):
    doc = nlp(text)
    keywords = [token.text for token in doc if token.pos_ in ['NOUN', 'VERB', 'ADJ']][:10]
    
    if len(keywords) < 3:
        return {"error": "Not enough content for quiz generation."}

    quiz = []
    for i in range(min(num_questions, len(keywords)//2)):
        question = f"What is related to '{keywords[i*2]}'?"
        correct = keywords[i*2 + 1] if i*2 + 1 < len(keywords) else "Key concept"
        options = [correct, "Unrelated term", "Another concept", "Basic idea"]
        random.shuffle(options)
        quiz.append({
            "question": question,
            "options": options,
            "answer": correct
        })

    return quiz

if __name__ == "__main__":
    # ✅ Get text from command line argument
    text = sys.argv[1] if len(sys.argv) > 1 else "Default text about Python programming."
    
    # ✅ Generate quiz and print as JSON (for Node.js to read)
    result = generate_quiz(text)
    print(json.dumps(result))
