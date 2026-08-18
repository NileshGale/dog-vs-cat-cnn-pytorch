# Dog vs Cat Classifier - Detailed File Explanation

This document provides a comprehensive explanation of every file in the **Dog vs Cat Classifier** project repository.

---

## 📁 Repository Overview

```
Dog_and_Cat_Classifier/
│
├── app.py                    # Flask Web Server & API Routing
├── model.py                  # PyTorch CNN Architecture & Inference Engine
├── requirements.txt          # Project Python Dependencies
├── best_model.pth            # Trained PyTorch Model Weights Checkpoint
├── dog_and_cat_cnn.ipynb     # Jupyter Notebook (Training, Evaluation & Tuning)
├── README.md                 # Project Documentation & Setup Guide
├── LICENSE                   # MIT License
├── .gitignore                # Git Exclude Configuration
│
├── templates/
│   └── index.html            # HTML5 Web UI Interface
│
└── static/
    ├── css/
    │   └── style.css         # Light-Theme CSS Design System
    └── js/
        └── main.js           # Interactive Client-Side JavaScript
```

---

## 📄 File-by-File Explanation

### 1. [`app.py`](file:///d:/Minor_Project/Dog_and%20Cat_Classifier/app.py) — Flask Web Application Server
- **Purpose**: Acts as the HTTP web server for the application.
- **Key Functionality**:
  - Sets up Flask web application routes.
  - Serves the frontend web page at `GET /`.
  - Exposes `POST /predict` API endpoint to accept user-uploaded image files (`.png`, `.jpg`, `.jpeg`, `.webp`, `.bmp`).
  - Calls `predict_image()` from `model.py` to analyze uploaded image streams.
  - Returns structured JSON responses containing predicted class, confidence percentage, raw probability, and ambiguity warnings.
  - Serves a `/health` endpoint for monitoring server status.

---

### 2. [`model.py`](file:///d:/Minor_Project/Dog_and%20Cat_Classifier/model.py) — PyTorch CNN Architecture & Inference Pipeline
- **Purpose**: Defines the neural network architecture and provides the image inference engine.
- **Key Functionality**:
  - **`CNN` Class**: Inherits from `torch.nn.Module` and defines the 3-layer Convolutional Neural Network (Conv2d $\rightarrow$ BatchNorm2d $\rightarrow$ ReLU $\rightarrow$ MaxPool2d) followed by a 512-node Dense Linear classifier head with 50% Dropout.
  - **`load_classifier_model()`**: Safe loader function that reads model weights from `best_model.pth` onto CPU/GPU in evaluation mode (`eval()`).
  - **`transform`**: Preprocessing pipeline that resizes images to $150 \times 150$, converts them to PyTorch Tensors, and normalizes pixel values to $[-1, 1]$.
  - **`predict_image(image_bytes)`**: Converts image bytes into a normalized tensor, performs a forward pass, applies `torch.sigmoid()`, and returns class predictions, confidence percentages, and multi-subject ambiguity alerts.

---

### 3. [`requirements.txt`](file:///d:/Minor_Project/Dog_and%20Cat_Classifier/requirements.txt) — Dependencies Specification
- **Purpose**: Specifies exact Python packages required to run the project.
- **Packages Included**:
  - `torch`: PyTorch deep learning framework.
  - `torchvision`: Computer vision tools and transformations.
  - `pillow`: Python Imaging Library (PIL) for image decoding.
  - `flask`: Micro web framework.
  - `werkzeug`: WSGI web server utility library for filename security.
  - `numpy`: Numerical processing library.

---

### 4. [`best_model.pth`](file:///d:/Minor_Project/Dog_and%20Cat_Classifier/best_model.pth) — Model State Checkpoint
- **Purpose**: Binary PyTorch checkpoint file containing trained state parameters (weights and biases).
- **Key Details**:
  - Binary file (~85.3 MB).
  - Saved during training whenever validation loss reached a new minimum.
  - Reaches **~83.2% test accuracy** on unseen dog and cat images.

---

### 5. [`dog_and_cat_cnn.ipynb`](file:///d:/Minor_Project/Dog_and%20Cat_Classifier/dog_and_cat_cnn.ipynb) — Model Training & Research Notebook
- **Purpose**: Interactive Jupyter Notebook used to build, train, tune, and evaluate the CNN model.
- **Sections Included**:
  - Dataset loading (`PetImages/Cat`, `PetImages/Dog`) via `ImageFolder`.
  - Train/Validation/Test split (70% train, 15% val, 15% test).
  - Data Augmentation pipeline (Random Horizontal Flip, Rotation, Color Jitter).
  - Training loop running for 10 epochs using `BCEWithLogitsLoss` loss function and `Adam` optimizer.
  - Test evaluation accuracy calculation.

---

### 6. [`templates/index.html`](file:///d:/Minor_Project/Dog_and%20Cat_Classifier/templates/index.html) — HTML5 Web Interface Template
- **Purpose**: Semantic HTML5 markup for the web interface.
- **Key Sections**:
  - **Header**: App title, brand icon, and live server status indicator.
  - **Hero Section**: Explanatory subtitle and feature highlights.
  - **Upload Card**: Drag-and-drop dropzone, file browser input, and preview area.
  - **Result Card**: Class prediction badge (`Dog 🐶` / `Cat 🐱`), animated confidence meter, details grid, and ambiguity alert banner.
  - **Footer**: Credits and Instagram link.

---

### 7. [`static/css/style.css`](file:///d:/Minor_Project/Dog_and%20Cat_Classifier/static/css/style.css) — Light-Theme CSS Stylesheet
- **Purpose**: Provides custom styling, layout, and visual theme.
- **Design System Highlights**:
  - Modern light theme palette (`#f8fafc` canvas, `#ffffff` card surfaces, `#4f46e5` primary accent).
  - Custom drag-and-drop hover animations.
  - Smooth progress bar transitions for confidence levels.
  - Styled warning banners for mixed/ambiguous images.
  - Fully responsive design using Flexbox and Grid.

---

### 8. [`static/js/main.js`](file:///d:/Minor_Project/Dog_and%20Cat_Classifier/static/js/main.js) — Client-Side Script
- **Purpose**: Handles frontend user interactions and AJAX API requests.
- **Key Logic**:
  - Drag-and-drop event listeners (`dragover`, `dragleave`, `drop`).
  - Instant client-side image preview rendering via FileReader API.
  - Asynchronous form submission to `POST /predict` using native `fetch`.
  - Dynamic updates to DOM elements (confidence bar width, class badge colors, loading spinners, ambiguity alerts).

---

### 9. [`README.md`](file:///d:/Minor_Project/Dog_and%20Cat_Classifier/README.md) — Documentation & Setup Guide
- **Purpose**: Main project documentation on GitHub.
- **Contents**:
  - Project summary and features.
  - Architecture breakdown.
  - Quick start instructions (`pip install -r requirements.txt` and `python app.py`).
  - Web UI usage notes and license.

---

### 10. [`LICENSE`](file:///d:/Minor_Project/Dog_and%20Cat_Classifier/LICENSE) — MIT License
- **Purpose**: Open-source license granting permission to view, modify, and distribute the codebase.

---

### 11. [`.gitignore`](file:///d:/Minor_Project/Dog_and%20Cat_Classifier/.gitignore) — Version Control Exclude Configuration
- **Purpose**: Prevents tracking large binary files, datasets, temporary files, and Python cache directories (such as `PetImages/`, `.ipynb_checkpoints`, and `__pycache__`).
