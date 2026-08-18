document.addEventListener('DOMContentLoaded', () => {
    const dropZone = document.getElementById('dropZone');
    const fileInput = document.getElementById('fileInput');
    const dropZoneContent = document.getElementById('dropZoneContent');
    const previewContainer = document.getElementById('previewContainer');
    const imagePreview = document.getElementById('imagePreview');
    const removeImgBtn = document.getElementById('removeImgBtn');
    const uploadForm = document.getElementById('uploadForm');
    const predictBtn = document.getElementById('predictBtn');
    const btnSpinner = document.getElementById('btnSpinner');
    const btnText = predictBtn.querySelector('.btn-text');

    const resultPlaceholder = document.getElementById('resultPlaceholder');
    const resultContent = document.getElementById('resultContent');
    const classLabel = document.getElementById('classLabel');
    const confidenceBadge = document.getElementById('confidenceBadge');
    const meterPercent = document.getElementById('meterPercent');
    const progressBarFill = document.getElementById('progressBarFill');
    const detailClass = document.getElementById('detailClass');
    const detailRawProb = document.getElementById('detailRawProb');
    const ambiguityAlert = document.getElementById('ambiguityAlert');
    const ambiguityNote = document.getElementById('ambiguityNote');
    const errorAlert = document.getElementById('errorAlert');
    const errorMessage = document.getElementById('errorMessage');

    let currentFile = null;

    // Drag and Drop Event Handlers
    ['dragenter', 'dragover'].forEach(eventName => {
        dropZone.addEventListener(eventName, (e) => {
            e.preventDefault();
            e.stopPropagation();
            dropZone.classList.add('drag-over');
        });
    });

    ['dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, (e) => {
            e.preventDefault();
            e.stopPropagation();
            dropZone.classList.remove('drag-over');
        });
    });

    dropZone.addEventListener('drop', (e) => {
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            handleFileSelect(files[0]);
        }
    });

    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            handleFileSelect(e.target.files[0]);
        }
    });

    removeImgBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        resetFileInput();
    });

    function handleFileSelect(file) {
        if (!file.type.startsWith('image/')) {
            showError('Please select a valid image file (PNG, JPG, JPEG, WEBP, BMP).');
            return;
        }

        hideError();
        currentFile = file;

        // Preview Image
        const reader = new FileReader();
        reader.onload = (e) => {
            imagePreview.src = e.target.result;
            dropZoneContent.classList.add('hidden');
            previewContainer.classList.remove('hidden');
            predictBtn.disabled = false;
        };
        reader.readAsDataURL(file);
    }

    function resetFileInput() {
        currentFile = null;
        fileInput.value = '';
        imagePreview.src = '';
        previewContainer.classList.add('hidden');
        dropZoneContent.classList.remove('hidden');
        predictBtn.disabled = true;
        hideError();
    }

    // Form Submission Handler
    uploadForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!currentFile) return;

        setLoadingState(true);
        hideError();

        const formData = new FormData();
        formData.append('file', currentFile);

        try {
            const response = await fetch('/predict', {
                method: 'POST',
                body: formData
            });

            const data = await response.json();

            if (data.success) {
                displayResult(data.prediction);
            } else {
                showError(data.error || 'Failed to analyze the image.');
            }
        } catch (error) {
            showError('Network or server error while submitting image: ' + error.message);
        } finally {
            setLoadingState(false);
        }
    });

    function displayResult(prediction) {
        const isDog = prediction.class === 'Dog';
        const labelText = isDog ? 'Dog 🐶' : 'Cat 🐱';
        const confidenceText = `${prediction.confidence}%`;

        // Update Class Label
        classLabel.textContent = labelText;
        classLabel.className = `class-label ${isDog ? 'class-dog' : 'class-cat'}`;

        // Update Confidence Badge
        confidenceBadge.textContent = confidenceText;
        confidenceBadge.className = `confidence-badge ${isDog ? 'badge-dog' : 'badge-cat'}`;

        // Update Progress Bar
        meterPercent.textContent = confidenceText;
        progressBarFill.style.width = `${prediction.confidence}%`;
        progressBarFill.className = `progress-bar-fill ${isDog ? 'progress-dog' : 'progress-cat'}`;

        // Update Details
        detailClass.textContent = prediction.class;
        detailRawProb.textContent = `${prediction.raw_probability} (${(prediction.raw_probability * 100).toFixed(1)}% Dog)`;

        // Handle Ambiguity / Mixed Subjects Alert
        if (prediction.is_ambiguous) {
            ambiguityNote.textContent = prediction.ambiguity_note || "Features of both Cat and Dog detected in this image. Binary classifier selected dominant subject.";
            ambiguityAlert.classList.remove('hidden');
        } else {
            ambiguityAlert.classList.add('hidden');
        }

        // Show Results
        resultPlaceholder.classList.add('hidden');
        resultContent.classList.remove('hidden');
    }

    function setLoadingState(isLoading) {
        predictBtn.disabled = isLoading;
        if (isLoading) {
            btnText.textContent = 'Analyzing Image...';
            btnSpinner.classList.remove('hidden');
        } else {
            btnText.textContent = 'Classify Image';
            btnSpinner.classList.add('hidden');
        }
    }

    function showError(msg) {
        errorMessage.textContent = msg;
        errorAlert.classList.remove('hidden');
    }

    function hideError() {
        errorAlert.classList.add('hidden');
    }
});
