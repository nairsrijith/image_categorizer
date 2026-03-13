document.addEventListener('DOMContentLoaded', function() {
    const category1Input = document.getElementById('category1');
    const category2Input = document.getElementById('category2');
    const folderInput = document.getElementById('folderInput');
    const setupContainer = document.getElementById('setupContainer');
    const folderLabel = document.getElementById('folderLabel');
    const categoriesDisplay = document.getElementById('categoriesDisplay');
    const category1Title = document.getElementById('category1Title');
    const category2Title = document.getElementById('category2Title');
    const imagesSection = document.getElementById('imagesSection');
    const carouselCenter = document.getElementById('carouselCenter');
    const carouselPrevImage = document.getElementById('carouselPrevImage');
    const carouselNextImage = document.getElementById('carouselNextImage');
    const carouselPrev = document.getElementById('carouselPrev');
    const carouselNext = document.getElementById('carouselNext');
    const resetButton = document.getElementById('resetButton');

    const drop1 = document.getElementById('drop1');
    const drop2 = document.getElementById('drop2');
    const congratulationsModal = document.getElementById('congratulationsModal');
    const newGameButton = document.getElementById('newGameButton');
    const resetConfirmModal = document.getElementById('resetConfirmModal');
    const resetConfirmYes = document.getElementById('resetConfirmYes');
    const resetConfirmNo = document.getElementById('resetConfirmNo');

    console.log('ResetButton element:', resetButton);

    let images = [];
    let category1 = '';
    let category2 = '';
    let totalImages = 0;
    let currentCenterIndex = 0;

    // Sound functions using Web Audio API
    function playCorrectSound() {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const now = audioContext.currentTime;
        
        // Create oscillator for a pleasant "correct" chime
        const osc = audioContext.createOscillator();
        const gain = audioContext.createGain();
        osc.connect(gain);
        gain.connect(audioContext.destination);
        
        osc.frequency.value = 1000;
        osc.type = 'sine';
        gain.gain.setValueAtTime(0.3, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
        
        osc.start(now);
        osc.stop(now + 0.2);
    }

    function playWrongSound() {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const now = audioContext.currentTime;
        
        // Create oscillator for error buzzer
        const osc = audioContext.createOscillator();
        const gain = audioContext.createGain();
        osc.connect(gain);
        gain.connect(audioContext.destination);
        
        osc.frequency.setValueAtTime(500, now);
        osc.frequency.setValueAtTime(300, now + 0.1);
        osc.type = 'square';
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.setValueAtTime(0, now + 0.15);
        
        osc.start(now);
        osc.stop(now + 0.15);
    }

    function playAppliauseSound() {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const now = audioContext.currentTime;
        
        // Create applause-like sound using multiple oscillators
        const frequencies = [800, 1000, 1200, 1400, 1600];
        frequencies.forEach((freq, index) => {
            const osc = audioContext.createOscillator();
            const gain = audioContext.createGain();
            osc.connect(gain);
            gain.connect(audioContext.destination);
            
            osc.frequency.value = freq + (Math.random() * 100 - 50);
            osc.type = 'triangle';
            
            const startTime = now + (index * 0.05);
            gain.gain.setValueAtTime(0.15, startTime);
            gain.gain.exponentialRampToValueAtTime(0.01, startTime + 0.8);
            
            osc.start(startTime);
            osc.stop(startTime + 0.8);
        });
    }

    // Enable folder button when both categories are entered
    function checkCategories() {
        category1 = category1Input.value.trim();
        category2 = category2Input.value.trim();
        if (category1 && category2) {
            folderInput.disabled = false;
            folderLabel.classList.remove('disabled');
        } else {
            folderInput.disabled = true;
            folderLabel.classList.add('disabled');
        }
    }

    category1Input.addEventListener('input', checkCategories);
    category2Input.addEventListener('input', checkCategories);

    // Check if all images are correctly placed
    function checkAllPlaced() {
        if (images.length === 0 && totalImages > 0) {
            playAppliauseSound();
            congratulationsModal.style.display = 'flex';
        }
    }

    // Carousel navigation
    carouselPrev.addEventListener('click', function() {
        currentCenterIndex = (currentCenterIndex - 1 + images.length) % images.length;
        updateCarousel();
    });

    carouselNext.addEventListener('click', function() {
        currentCenterIndex = (currentCenterIndex + 1) % images.length;
        updateCarousel();
    });

    // Fisher-Yates shuffle algorithm
    function shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }

    // Handle folder selection
    folderInput.addEventListener('change', function(e) {
        const files = Array.from(e.target.files)
            .filter(file => file.type.startsWith('image/'))
            .filter(file => {
                const name = file.name.toLowerCase();
                const hasCategory1 = name.includes(category1.toLowerCase());
                const hasCategory2 = name.includes(category2.toLowerCase());
                // Include only if it has exactly one category, not both
                return (hasCategory1 || hasCategory2) && !(hasCategory1 && hasCategory2);
            });
        images = files.map(file => ({
            file: file,
            url: URL.createObjectURL(file),
            name: file.name,
            correctCategory: file.name.toLowerCase().includes(category1.toLowerCase()) ? 1 : 2
        }));
        totalImages = images.length;
        congratulationsModal.style.display = 'none';
        shuffleArray(images);
        
        // Show categories display and images section, hide setup
        setupContainer.style.display = 'none';
        category1Title.textContent = category1;
        category2Title.textContent = category2;
        categoriesDisplay.style.display = 'flex';
        imagesSection.style.display = 'block';
        resetButton.style.display = 'inline-block';
        
        displayImages();
    });

    function displayImages() {
        carouselCenter.innerHTML = '';
        carouselPrevImage.innerHTML = '';
        carouselNextImage.innerHTML = '';
        draggedElement = null;
        
        if (images.length === 0) {
            carouselPrev.disabled = true;
            carouselNext.disabled = true;
            return;
        }
        
        currentCenterIndex = 0;
        updateCarousel();
    }
    
    function updateCarousel() {
        carouselCenter.innerHTML = '';
        carouselPrevImage.innerHTML = '';
        carouselNextImage.innerHTML = '';
        
        if (images.length === 0) {
            return;
        }
        
        const prevIndex = (currentCenterIndex - 1 + images.length) % images.length;
        const nextIndex = (currentCenterIndex + 1) % images.length;
        
        // Create center image
        const centerImage = images[currentCenterIndex];
        const centerElement = document.createElement('div');
        centerElement.className = 'image-item';
        centerElement.draggable = true;
        centerElement.dataset.index = currentCenterIndex;
        centerElement.dataset.isCentered = 'true';
        centerElement.innerHTML = `<img src="${centerImage.url}" alt="${centerImage.name}">`;
        carouselCenter.appendChild(centerElement);
        
        // Create previous image
        if (images.length > 1) {
            const prevImage = images[prevIndex];
            const prevElement = document.createElement('div');
            prevElement.className = 'image-item';
            prevElement.dataset.index = prevIndex;
            prevElement.innerHTML = `<img src="${prevImage.url}" alt="${prevImage.name}">`;
            prevElement.addEventListener('click', function() {
                currentCenterIndex = prevIndex;
                updateCarousel();
            });
            carouselPrevImage.appendChild(prevElement);
            
            // Create next image
            const nextImage = images[nextIndex];
            const nextElement = document.createElement('div');
            nextElement.className = 'image-item';
            nextElement.dataset.index = nextIndex;
            nextElement.innerHTML = `<img src="${nextImage.url}" alt="${nextImage.name}">`;
            nextElement.addEventListener('click', function() {
                currentCenterIndex = nextIndex;
                updateCarousel();
            });
            carouselNextImage.appendChild(nextElement);
        }
        
        // Update nav button states
        carouselPrev.disabled = images.length <= 1;
        carouselNext.disabled = images.length <= 1;
    }

    // Drag and drop functionality
    let draggedElement = null;

    document.addEventListener('dragstart', function(e) {
        const imageItem = e.target.closest('.image-item');
        // Only allow dragging if it's a centered image (in carouselCenter)
        if (imageItem && imageItem.parentElement === carouselCenter) {
            draggedElement = imageItem;
            e.dataTransfer.effectAllowed = 'move';
        }
    });

    document.addEventListener('dragover', function(e) {
        e.preventDefault();
        if (e.target.classList.contains('drop-zone') || e.target.closest('.drop-zone')) {
            e.dataTransfer.dropEffect = 'move';
            e.target.closest('.drop-zone').classList.add('drag-over');
        }
    });

    document.addEventListener('dragleave', function(e) {
        const dropZone = e.target.closest('.drop-zone');
        if (dropZone) {
            dropZone.classList.remove('drag-over');
        }
    });

    document.addEventListener('drop', function(e) {
        e.preventDefault();
        const dropZone = e.target.closest('.drop-zone');
        if (dropZone && draggedElement) {
            dropZone.classList.remove('drag-over');
            const imageIndex = parseInt(draggedElement.dataset.index);
            
            // Validate image exists and index is valid
            if (isNaN(imageIndex) || !images[imageIndex]) {
                draggedElement = null;
                return;
            }
            
            const image = images[imageIndex];
            const isCorrect = (dropZone.id === 'drop1' && image.correctCategory === 1) ||
                              (dropZone.id === 'drop2' && image.correctCategory === 2);

            // Create overlay
            const overlay = document.createElement('div');
            overlay.className = `overlay ${isCorrect ? 'correct' : 'incorrect'}`;
            overlay.textContent = isCorrect ? '✓' : '✗';
            draggedElement.appendChild(overlay);

            if (isCorrect) {
                // Play correct sound
                playCorrectSound();
                // Move to category box
                dropZone.appendChild(draggedElement);
                // Remove from images array
                images.splice(imageIndex, 1);
                // Refresh carousel to show remaining images
                displayImages();
                // Remove overlay after 5 seconds
                setTimeout(() => {
                    overlay.remove();
                    checkAllPlaced();
                }, 1000);
            } else {
                // Play wrong sound
                playWrongSound();
                // Save the image data before removing from arrays
                const imageToMove = images[imageIndex];
                const movedElement = draggedElement; // Store reference before it's cleared
                
                // Move draggedElement to drop zone to show visual feedback
                dropZone.appendChild(draggedElement);
                
                // Show overlay briefly, then move image to end of list
                setTimeout(() => {
                    // Remove only the incorrectly placed element, not the entire zone
                    movedElement.remove();
                    
                    // Remove image from current position in array
                    images.splice(imageIndex, 1);
                    
                    // Add image to end of array
                    images.push(imageToMove);
                    
                    // Adjust center index if needed
                    if (currentCenterIndex >= images.length && images.length > 0) {
                        currentCenterIndex = images.length - 1;
                    } else if (images.length === 0) {
                        currentCenterIndex = 0;
                    }
                    
                    // Update carousel display
                    updateCarousel();
                }, 500);
                draggedElement = null;
                return;
            }
        }
        draggedElement = null;
    });

    // Reset functionality on main game page
    resetButton.addEventListener('click', function() {
        console.log('Reset button clicked');
        resetConfirmModal.style.display = 'flex';
    });

    // Handle reset confirmation - Yes
    resetConfirmYes.addEventListener('click', function() {
        console.log('Confirmed reset');
        category1Input.value = '';
        category2Input.value = '';
        folderInput.value = '';
        images = [];
        totalImages = 0;
        draggedElement = null;
        currentCenterIndex = 0;
        
        console.log('About to set setupContainer display to flex');
        setupContainer.style.display = 'flex';
        categoriesDisplay.style.display = 'none';
        imagesSection.style.display = 'none';
        resetButton.style.display = 'none';
        
        carouselCenter.innerHTML = '';
        carouselPrevImage.innerHTML = '';
        carouselNextImage.innerHTML = '';
        drop1.innerHTML = '';
        drop2.innerHTML = '';
        congratulationsModal.style.display = 'none';
        resetConfirmModal.style.display = 'none';
        checkCategories();
        console.log('Reset completed');
    });

    // Handle reset confirmation - No/Cancel
    resetConfirmNo.addEventListener('click', function() {
        resetConfirmModal.style.display = 'none';
    });

    // New game functionality
    newGameButton.addEventListener('click', function() {
        category1Input.value = '';
        category2Input.value = '';
        folderInput.value = '';
        images = [];
        totalImages = 0;
        draggedElement = null;
        currentCenterIndex = 0;
        
        categoriesDisplay.style.display = 'none';
        imagesSection.style.display = 'none';
        resetButton.style.display = 'none';
        congratulationsModal.style.display = 'none';
        
        carouselCenter.innerHTML = '';
        carouselPrevImage.innerHTML = '';
        carouselNextImage.innerHTML = '';
        drop1.innerHTML = '';
        drop2.innerHTML = '';
        
        setupContainer.style.display = 'flex';
        checkCategories();
    });
});