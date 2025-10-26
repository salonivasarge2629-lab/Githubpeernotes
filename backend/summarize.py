from transformers import T5Tokenizer, T5ForConditionalGeneration
import sys
import os

# Get absolute path to current script
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(BASE_DIR, "summarizer_model")

# Load the fine-tuned model
tokenizer = T5Tokenizer.from_pretrained(MODEL_PATH)
model = T5ForConditionalGeneration.from_pretrained(MODEL_PATH)

# Get text from command line
text = sys.argv[1] if len(sys.argv) > 1 else "No text provided"

# Generate summary
inputs = tokenizer(f"summarize: {text}", return_tensors='pt', max_length=512, truncation=True)
summary_ids = model.generate(inputs.input_ids, max_length=50, num_beams=4, early_stopping=True)
summary = tokenizer.decode(summary_ids[0], skip_special_tokens=True)

print(summary)
