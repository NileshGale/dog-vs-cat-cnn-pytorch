# Dog vs. Cat Classifier using PyTorch & Flask

This repository contains a PyTorch-based Convolutional Neural Network (CNN) designed to classify images of cats and dogs, complete with a modern, lightweight Flask Web UI for real-time image prediction.

---

## 📌 Features

- **Custom PyTorch CNN**: 3-layer Convolutional architecture with Batch Normalization, ReLU activations, Max Pooling, and Dropout regularization.
- **High Accuracy**: Reaches **~83.2% accuracy** on unseen test datasets.
- **Flask Web Application**: Real-time image classification interface.
- **Lightweight Light-Themed UI**: Built with HTML5, CSS custom properties, drag-and-drop file upload, live client-side image preview, and animated confidence meters.
- **REST API Endpoint**: `/predict` endpoint returning JSON predictions and probability scores.

---

## 🛠️ Project Structure

```
Dog_and_Cat_Classifier/
│
├── PetImages/                # Dataset directory containing 'Cat' and 'Dog' subfolders (Excluded from Git)
├── dog_and_cat_cnn.ipynb     # Jupyter Notebook with training loops, experiments & tuning
├── best_model.pth            # Trained weights checkpoint for the best CNN model
├── model.py                  # PyTorch model architecture & inference prediction function
├── app.py                    # Flask web application server & API endpoints
├── requirements.txt          # Python project dependencies
│
├── templates/
│   └── index.html            # Lightweight HTML5 web interface
│
└── static/
    ├── css/
    │   └── style.css         # Light-theme design system & styles
    └── js/
        └── main.js           # Drag-and-drop, preview, and AJAX interaction script
```

---

## 🧠 Model Architecture

The custom Convolutional Neural Network (CNN) is built with `PyTorch`:

1. **Feature Extractor (`conv_layers`):**
   - **Conv Block 1:** `Conv2d(3 -> 32, k=3, p=1)` $\rightarrow$ `BatchNorm2d` $\rightarrow$ `ReLU` $\rightarrow$ `MaxPool2d(2x2)`
   - **Conv Block 2:** `Conv2d(32 -> 64, k=3, p=1)` $\rightarrow$ `BatchNorm2d` $\rightarrow$ `ReLU` $\rightarrow$ `MaxPool2d(2x2)`
   - **Conv Block 3:** `Conv2d(64 -> 128, k=3, p=1)` $\rightarrow$ `BatchNorm2d` $\rightarrow$ `ReLU` $\rightarrow$ `MaxPool2d(2x2)`

2. **Classifier Head (`fc_layers`):**
   - Flatten Layer ($18 \times 18 \times 128 = 41,472$ nodes)
   - Fully Connected Layer: $41,472 \rightarrow 512$ nodes
   - Dropout (probability = 0.5)
   - ReLU Activation
   - Output Layer: $512 \rightarrow 1$ (raw logits for binary classification)

---

## 🚀 Quick Start & Installation

### 1. Install Dependencies
Ensure Python 3.8+ is installed, then install the required packages:
```bash
pip install -r requirements.txt
```

### 2. Run the Flask Web Application
Launch the web interface locally:
```bash
python app.py
```
Open your browser and navigate to **`http://127.0.0.1:5000`**.

### 3. (Optional) Run Training via Jupyter Notebook
To retrain or experiment with model hyperparameters:
```bash
jupyter notebook dog_and_cat_cnn.ipynb
```

---

## 🌐 Web Application Preview

- **Drag & Drop Upload**: Easily drop image files (`.jpg`, `.png`, `.webp`, `.bmp`).
- **Live Preview**: Inspect images before classification.
- **Instant AI Feedback**: Displays predicted class badge (**Dog 🐶** or **Cat 🐱**), confidence percentage, and raw output probabilities.

---

## 📄 License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
