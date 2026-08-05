import torch
from diffusers import StableDiffusionPipeline
from flask import Flask, request, jsonify, send_file
import io
import os

app = Flask(__name__)

MODEL_ID = "runwayml/stable-diffusion-v1-5"
DEVICE = "cuda" if torch.cuda.is_available() else "cpu"

print(f"Loading AI Model on {DEVICE}...")

try:
    pipe = StableDiffusionPipeline.from_pretrained(
        MODEL_ID, 
        torch_dtype=torch.float16 if DEVICE == "cuda" else torch.float32,
        use_safetensors=True
    )
    if DEVICE == "cuda":
        pipe.to("cuda")
        pipe.enable_attention_slicing()
    
    print("Model Loaded Successfully!")
except Exception as e:
    print(f"Error loading model: {e}")

@app.route('/generate', methods=['POST'])
def generate():
    try:
        data = request.json
        prompt = data.get("prompt", "a photo of an astronaut riding a horse on mars")
        print(f"Generating: {prompt}")
        
        # Reducing steps for CPU speed if no CUDA
        num_steps = 20 if DEVICE == "cpu" else 50
        
        image = pipe(prompt, num_inference_steps=num_steps).images[0]
        
        img_io = io.BytesIO()
        image.save(img_io, 'PNG')
        img_io.seek(0)
        
        return send_file(img_io, mimetype='image/png')
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)
