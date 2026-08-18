import os
import torch
import torch.nn as nn
from torchvision import transforms
from PIL import Image
import io

class CNN(nn.Module):
    def __init__(self):
        super(CNN, self).__init__()

        self.conv_layers = nn.Sequential(
            nn.Conv2d(3, 32, kernel_size=3, padding=1),
            nn.BatchNorm2d(32),
            nn.ReLU(),
            nn.MaxPool2d(2, 2),

            nn.Conv2d(32, 64, kernel_size=3, padding=1),
            nn.BatchNorm2d(64),
            nn.ReLU(),
            nn.MaxPool2d(2, 2),

            nn.Conv2d(64, 128, kernel_size=3, padding=1),
            nn.BatchNorm2d(128),
            nn.ReLU(),
            nn.MaxPool2d(2, 2),
        )

        self.fc_layers = nn.Sequential(
            nn.Linear(18 * 18 * 128, 512),
            nn.Dropout(0.5),
            nn.ReLU(),
            nn.Linear(512, 1)
        )

    def forward(self, x):
        x = self.conv_layers(x)
        x = x.view(x.size(0), -1)
        x = self.fc_layers(x)
        return x

# Preprocessing transforms matching model evaluation setup
transform = transforms.Compose([
    transforms.Resize((150, 150)),
    transforms.ToTensor(),
    transforms.Normalize((0.5, 0.5, 0.5), (0.5, 0.5, 0.5))
])

def load_classifier_model(model_path="best_model.pth"):
    """
    Instantiates the CNN architecture and loads weights from the checkpoint.
    Returns (model, device).
    """
    device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
    model = CNN()
    
    if os.path.exists(model_path):
        state_dict = torch.load(model_path, map_location=device)
        model.load_state_dict(state_dict)
        print(f"Loaded trained model weights successfully from '{model_path}'.")
    else:
        print(f"Warning: Checkpoint '{model_path}' not found. Using randomly initialized model weights.")

    model.to(device)
    model.eval()
    return model, device

# Global model instance
_model = None
_device = None

def get_model():
    global _model, _device
    if _model is None:
        _model, _device = load_classifier_model()
    return _model, _device

def predict_image(image_bytes):
    """
    Predicts whether an input image is a Cat or a Dog.
    
    Returns a dict with keys:
    - 'class': 'Dog' or 'Cat'
    - 'confidence': float percentage (0.0 to 100.0)
    - 'raw_probability': float (0.0 to 1.0, representing P(Dog))
    """
    model, device = get_model()
    
    image = Image.open(io.BytesIO(image_bytes)).convert('RGB')
    tensor = transform(image).unsqueeze(0).to(device)
    
    with torch.no_grad():
        output = model(tensor)
        prob = torch.sigmoid(output).item()
        
    if prob >= 0.5:
        predicted_class = "Dog"
        confidence = prob * 100.0
    else:
        predicted_class = "Cat"
        confidence = (1.0 - prob) * 100.0
        
    # Ambiguity check: If probability is in the mixed range (0.20 <= prob <= 0.80), both features exist in image
    is_ambiguous = (0.20 <= prob <= 0.80)
    ambiguity_note = "Features of both Cat and Dog detected in this image. Binary classifier selected dominant subject." if is_ambiguous else ""

    return {
        "class": predicted_class,
        "confidence": round(confidence, 2),
        "raw_probability": round(prob, 4),
        "is_ambiguous": is_ambiguous,
        "ambiguity_note": ambiguity_note
    }

