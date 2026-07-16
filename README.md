# Dog vs. Cat Classifier using PyTorch (CNN)

This repository contains a PyTorch-based Convolutional Neural Network (CNN) designed to classify images of cats and dogs. The project demonstrates the full machine learning pipeline: from data preprocessing and augmentation to model building, training, evaluation, and hyperparameter tuning.

---

## 📌 Repository Information

- **Suggested Repository Name:** `dog-vs-cat-cnn-pytorch`
- **Suggested Repository Description:** `A PyTorch-based Convolutional Neural Network (CNN) for binary image classification of dogs and cats, featuring data augmentation, batch normalization, and dropout regularization.`

---

## 🛠️ Project Structure

```
Dog_and_Cat_Classifier/
│
├── PetImages/                # Dataset directory containing subfolders 'Cat' and 'Dog' (Excluded from Git)
├── dog_and_cat_cnn.ipynb     # Jupyter Notebook containing code, training experiments & tuning
├── best_model.pth            # The trained weights of the best CNN model checkpoint (Excluded from Git)
├── .gitignore                # Excludes large files, datasets, and local configurations
└── LICENSE                   # MIT License
```

---

## 🧠 Model Architecture & Details

The project constructs a custom Convolutional Neural Network (CNN) built with `PyTorch`. Below is the architecture detail for the final tuned version:

1. **Feature Extraction (`conv_layers`):**
   - **Layer 1:** 2D Convolution (3 input channels $\rightarrow$ 32 output channels, 3x3 kernel, padding=1) $\rightarrow$ Batch Normalization $\rightarrow$ ReLU $\rightarrow$ MaxPool (2x2)
   - **Layer 2:** 2D Convolution (32 channels $\rightarrow$ 64 channels, 3x3 kernel, padding=1) $\rightarrow$ Batch Normalization $\rightarrow$ ReLU $\rightarrow$ MaxPool (2x2)
   - **Layer 3:** 2D Convolution (64 channels $\rightarrow$ 128 channels, 3x3 kernel, padding=1) $\rightarrow$ Batch Normalization $\rightarrow$ ReLU $\rightarrow$ MaxPool (2x2)

2. **Classification Head (`fc_layers`):**
   - Flatten layer converting 3D feature map to 1D vector ($18 \times 18 \times 128 = 41,472$ nodes)
   - Fully Connected (Linear) Layer: 41,472 $\rightarrow$ 512 nodes
   - Dropout (probability = 0.5) to prevent overfitting
   - ReLU Activation
   - Fully Connected Output Layer: 512 $\rightarrow$ 1 (outputting raw logits for binary classification)

---

## 🚀 How It Works & Pipeline

1. **Dataset Split:**
   The `PetImages` dataset is split into **70% Training**, **15% Validation**, and **15% Testing**.

2. **Data Preprocessing & Augmentation:**
   To generalize the model better, the training set uses transformations:
   - Resize to $150 \times 150$ pixels
   - Random Horizontal Flips
   - Random Rotations (up to $15^\circ$)
   - Color Jitter (brightness and contrast adjustments)
   - Normalization matching standard distributions

3. **Loss Function and Optimizer:**
   - **Loss:** `BCEWithLogitsLoss` (Binary Cross Entropy with Logits)
   - **Optimizer:** `Adam` optimizer (learning rate = 0.001)

4. **Training Loop:**
   - Run for 10 epochs.
   - Evaluates on the Validation set after each epoch.
   - Saves only the checkpoint with the lowest validation loss to `best_model.pth`.

5. **Evaluation:**
   - Loads the best checkpoint (`best_model.pth`) and calculates accuracy on the unseen Test dataset.
   - Reaches ~**83% accuracy** on the test dataset.

---

## 💻 Setup and Usage

### Prerequisites
Ensure you have the following packages installed:
```bash
pip install torch torchvision jupyterlab
```

### Running the Notebook
1. Place your dataset inside a folder named `PetImages/` with two subfolders: `Cat` and `Dog`.
2. Open the notebook:
   ```bash
   jupyter notebook dog_and_cat_cnn.ipynb
   ```
3. Run all cells to preprocess, train, tune, and evaluate the classifier model.

---

## 📄 License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
