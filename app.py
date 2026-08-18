import os
from flask import Flask, render_template, request, jsonify
from werkzeug.utils import secure_filename
from model import predict_image

app = Flask(__name__)
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # 16 MB max upload limit

ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'webp', 'bmp'}

def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/predict', methods=['POST'])
def predict():
    if 'file' not in request.files:
        return jsonify({'success': False, 'error': 'No file submitted in request'}), 400
        
    file = request.files['file']
    
    if file.filename == '':
        return jsonify({'success': False, 'error': 'No file selected for uploading'}), 400
        
    if file and allowed_file(file.filename):
        try:
            image_bytes = file.read()
            result = predict_image(image_bytes)
            return jsonify({
                'success': True,
                'filename': secure_filename(file.filename),
                'prediction': result
            })
        except Exception as e:
            return jsonify({'success': False, 'error': f'Failed to process image: {str(e)}'}), 500
    else:
        return jsonify({'success': False, 'error': 'Invalid image format. Allowed formats: PNG, JPG, JPEG, WEBP, BMP'}), 400

@app.route('/health')
def health():
    return jsonify({'status': 'healthy', 'model': 'Dog vs Cat PyTorch CNN'})

if __name__ == '__main__':
    # Listen on localhost port 5000
    port = int(os.environ.get('PORT', 5000))
    print(f"Starting Dog vs Cat Classifier Web Server on http://127.0.0.1:{port}")
    app.run(host='0.0.0.0', port=port, debug=True)
