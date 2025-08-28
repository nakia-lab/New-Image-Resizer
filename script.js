class ImageResizer {
    constructor() {
        this.originalImage = null;
        this.processedImage = null;
        this.originalWidth = 0;
        this.originalHeight = 0;
        this.aspectRatio = 1;
        
        this.initializeElements();
        this.bindEvents();
        this.loadGallery();
    }

    initializeElements() {
        this.uploadArea = document.getElementById('uploadArea');
        this.fileInput = document.getElementById('fileInput');
        this.controlsSection = document.getElementById('controlsSection');
        this.previewSection = document.getElementById('previewSection');
        this.gallerySection = document.getElementById('gallerySection');
        
        this.widthInput = document.getElementById('width');
        this.heightInput = document.getElementById('height');
        this.maintainAspectRatio = document.getElementById('maintainAspectRatio');
        this.removeBackground = document.getElementById('removeBackground');
        this.tolerance = document.getElementById('tolerance');
        this.toleranceValue = document.getElementById('toleranceValue');
        this.format = document.getElementById('format');
        this.quality = document.getElementById('quality');
        this.qualityValue = document.getElementById('qualityValue');
        
        this.processBtn = document.getElementById('processBtn');
        this.resetBtn = document.getElementById('resetBtn');
        this.downloadBtn = document.getElementById('downloadBtn');
        this.saveBtn = document.getElementById('saveBtn');
        
        this.previewCanvas = document.getElementById('previewCanvas');
        this.imageInfo = document.getElementById('imageInfo');
        this.galleryGrid = document.getElementById('galleryGrid');
    }

    bindEvents() {
        // Upload events
        this.uploadArea.addEventListener('click', () => this.fileInput.click());
        this.uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            this.uploadArea.style.borderColor = '#764ba2';
            this.uploadArea.style.background = 'linear-gradient(135deg, #f0f4ff 0%, #e0e8ff 100%)';
        });
        this.uploadArea.addEventListener('dragleave', (e) => {
            e.preventDefault();
            this.uploadArea.style.borderColor = '#667eea';
            this.uploadArea.style.background = 'linear-gradient(135deg, #f8f9ff 0%, #e8ecff 100%)';
        });
        this.uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            this.uploadArea.style.borderColor = '#667eea';
            this.uploadArea.style.background = 'linear-gradient(135deg, #f8f9ff 0%, #e8ecff 100%)';
            
            const files = e.dataTransfer.files;
            if (files.length > 0) {
                this.handleFile(files[0]);
            }
        });
        this.fileInput.addEventListener('change', (e) => {
            if (e.target.files.length > 0) {
                this.handleFile(e.target.files[0]);
            }
        });

        // Control events
        this.widthInput.addEventListener('input', () => this.updateAspectRatio('width'));
        this.heightInput.addEventListener('input', () => this.updateAspectRatio('height'));
        this.tolerance.addEventListener('input', () => {
            this.toleranceValue.textContent = this.tolerance.value;
        });
        this.quality.addEventListener('input', () => {
            this.qualityValue.textContent = this.quality.value + '%';
        });

        // Button events
        this.processBtn.addEventListener('click', () => this.processImage());
        this.resetBtn.addEventListener('click', () => this.reset());
        this.downloadBtn.addEventListener('click', () => this.downloadImage());
        this.saveBtn.addEventListener('click', () => this.saveToGallery());
    }

    handleFile(file) {
        if (!file.type.startsWith('image/')) {
            alert('Please select a valid image file.');
            return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
            this.originalImage = new Image();
            this.originalImage.onload = () => {
                this.originalWidth = this.originalImage.width;
                this.originalHeight = this.originalImage.height;
                this.aspectRatio = this.originalWidth / this.originalHeight;
                
                this.widthInput.value = this.originalWidth;
                this.heightInput.value = this.originalHeight;
                
                this.controlsSection.style.display = 'grid';
                this.previewSection.style.display = 'block';
                
                this.displayOriginalImage();
            };
            this.originalImage.src = e.target.result;
        };
        reader.readAsDataURL(file);
    }

    displayOriginalImage() {
        const canvas = this.previewCanvas;
        const ctx = canvas.getContext('2d');
        
        canvas.width = this.originalWidth;
        canvas.height = this.originalHeight;
        
        ctx.drawImage(this.originalImage, 0, 0);
        
        this.updateImageInfo('Original Image');
    }

    updateAspectRatio(changedDimension) {
        if (!this.maintainAspectRatio.checked) return;
        
        if (changedDimension === 'width') {
            const newWidth = parseInt(this.widthInput.value) || 0;
            if (newWidth > 0) {
                this.heightInput.value = Math.round(newWidth / this.aspectRatio);
            }
        } else {
            const newHeight = parseInt(this.heightInput.value) || 0;
            if (newHeight > 0) {
                this.widthInput.value = Math.round(newHeight * this.aspectRatio);
            }
        }
    }

    async processImage() {
        if (!this.originalImage) return;
        
        this.processBtn.innerHTML = '<div class="loading"></div> Processing...';
        this.processBtn.disabled = true;
        
        try {
            const canvas = this.previewCanvas;
            const ctx = canvas.getContext('2d');
            
            const newWidth = parseInt(this.widthInput.value) || this.originalWidth;
            const newHeight = parseInt(this.heightInput.value) || this.originalHeight;
            
            canvas.width = newWidth;
            canvas.height = newHeight;
            
            // Clear canvas
            ctx.clearRect(0, 0, newWidth, newHeight);
            
            // Draw resized image
            ctx.drawImage(this.originalImage, 0, 0, newWidth, newHeight);
            
            // Background removal
            if (this.removeBackground.checked) {
                await this.removeBackgroundFromCanvas(canvas);
            }
            
            this.processedImage = canvas.toDataURL();
            this.updateImageInfo('Processed Image');
            
        } catch (error) {
            console.error('Error processing image:', error);
            alert('Error processing image. Please try again.');
        } finally {
            this.processBtn.innerHTML = '<i class="fas fa-play"></i> Process Image';
            this.processBtn.disabled = false;
        }
    }

    async removeBackgroundFromCanvas(canvas) {
        const ctx = canvas.getContext('2d');
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;
        const tolerance = parseInt(this.tolerance.value);
        
        // Get the color of the top-left pixel as background color
        const bgR = data[0];
        const bgG = data[1];
        const bgB = data[2];
        
        for (let i = 0; i < data.length; i += 4) {
            const r = data[i];
            const g = data[i + 1];
            const b = data[i + 2];
            
            // Calculate color difference
            const diff = Math.sqrt(
                Math.pow(r - bgR, 2) + 
                Math.pow(g - bgG, 2) + 
                Math.pow(b - bgB, 2)
            );
            
            // If color is similar to background, make it transparent
            if (diff < tolerance * 2.55) { // Convert percentage to 0-255 range
                data[i + 3] = 0; // Set alpha to 0 (transparent)
            }
        }
        
        ctx.putImageData(imageData, 0, 0);
    }

    updateImageInfo(title) {
        const canvas = this.previewCanvas;
        const format = this.format.value;
        const quality = this.quality.value / 100;
        
        const size = this.formatFileSize(canvas.toDataURL(`image/${format}`, quality));
        
        this.imageInfo.innerHTML = `
            <strong>${title}</strong><br>
            Dimensions: ${canvas.width} × ${canvas.height} pixels<br>
            Format: ${format.toUpperCase()}<br>
            Quality: ${this.quality.value}%<br>
            Size: ${size}
        `;
    }

    formatFileSize(dataUrl) {
        const base64 = dataUrl.split(',')[1];
        const bytes = atob(base64).length;
        
        if (bytes < 1024) return bytes + ' B';
        if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
        return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
    }

    downloadImage() {
        if (!this.processedImage) {
            alert('Please process an image first.');
            return;
        }
        
        const format = this.format.value;
        const quality = this.quality.value / 100;
        const dataUrl = this.previewCanvas.toDataURL(`image/${format}`, quality);
        
        const link = document.createElement('a');
        link.download = `processed_image.${format}`;
        link.href = dataUrl;
        link.click();
    }

    saveToGallery() {
        if (!this.processedImage) {
            alert('Please process an image first.');
            return;
        }
        
        const format = this.format.value;
        const quality = this.quality.value / 100;
        const dataUrl = this.previewCanvas.toDataURL(`image/${format}`, quality);
        
        const savedImage = {
            id: Date.now(),
            dataUrl: dataUrl,
            width: this.previewCanvas.width,
            height: this.previewCanvas.height,
            format: format,
            quality: this.quality.value,
            timestamp: new Date().toLocaleString()
        };
        
        this.saveToLocalStorage(savedImage);
        this.loadGallery();
        
        // Show success message
        this.saveBtn.innerHTML = '<i class="fas fa-check"></i> Saved!';
        setTimeout(() => {
            this.saveBtn.innerHTML = '<i class="fas fa-save"></i> Save to Gallery';
        }, 2000);
    }

    saveToLocalStorage(image) {
        let gallery = JSON.parse(localStorage.getItem('imageGallery') || '[]');
        gallery.unshift(image); // Add to beginning
        
        // Keep only last 20 images
        if (gallery.length > 20) {
            gallery = gallery.slice(0, 20);
        }
        
        localStorage.setItem('imageGallery', JSON.stringify(gallery));
    }

    loadGallery() {
        const gallery = JSON.parse(localStorage.getItem('imageGallery') || '[]');
        
        if (gallery.length === 0) {
            this.gallerySection.style.display = 'none';
            return;
        }
        
        this.gallerySection.style.display = 'block';
        this.galleryGrid.innerHTML = '';
        
        gallery.forEach(image => {
            const item = document.createElement('div');
            item.className = 'gallery-item';
            item.innerHTML = `
                <img src="${image.dataUrl}" alt="Saved image">
                <div class="gallery-item-info">
                    <h4>${image.width} × ${image.height}</h4>
                    <p>${image.format.toUpperCase()} • ${image.quality}% • ${image.timestamp}</p>
                </div>
            `;
            
            item.addEventListener('click', () => {
                this.loadImageFromGallery(image);
            });
            
            this.galleryGrid.appendChild(item);
        });
    }

    loadImageFromGallery(image) {
        this.processedImage = image.dataUrl;
        
        const img = new Image();
        img.onload = () => {
            this.previewCanvas.width = image.width;
            this.previewCanvas.height = image.height;
            
            const ctx = this.previewCanvas.getContext('2d');
            ctx.drawImage(img, 0, 0);
            
            this.widthInput.value = image.width;
            this.heightInput.value = image.height;
            this.format.value = image.format;
            this.quality.value = image.quality;
            this.qualityValue.textContent = image.quality + '%';
            
            this.updateImageInfo('Gallery Image');
            this.previewSection.style.display = 'block';
        };
        img.src = image.dataUrl;
    }

    reset() {
        this.originalImage = null;
        this.processedImage = null;
        this.originalWidth = 0;
        this.originalHeight = 0;
        this.aspectRatio = 1;
        
        this.controlsSection.style.display = 'none';
        this.previewSection.style.display = 'none';
        
        this.widthInput.value = '';
        this.heightInput.value = '';
        this.removeBackground.checked = false;
        this.tolerance.value = 30;
        this.toleranceValue.textContent = '30';
        this.format.value = 'png';
        this.quality.value = 90;
        this.qualityValue.textContent = '90%';
        
        this.fileInput.value = '';
    }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    new ImageResizer();
}); 
