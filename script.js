// ============================================
// WhatsAPPrewards - Main Application Logic
// ============================================

class WhatsAPPrewards {
    constructor() {
        this.currentStep = 1;
        this.userData = {
            fullName: '',
            phone: '',
            code: '',
            timestamp: null
        };
        this.init();
    }

    init() {
        this.loadUserData();
        this.attachEventListeners();
    }

    // ============================================
    // Navigation
    // ============================================

    goToStep(stepNumber) {
        const currentStepEl = document.querySelector(`.step-${this.currentStep}`);
        const nextStepEl = document.querySelector(`.step-${stepNumber}`);

        if (!currentStepEl || !nextStepEl) return;

        // Add animation class
        if (stepNumber > this.currentStep) {
            currentStepEl.classList.remove('active');
        } else {
            currentStepEl.classList.add('prev');
            setTimeout(() => currentStepEl.classList.remove('prev'), 300);
        }

        currentStepEl.classList.remove('active');
        nextStepEl.classList.add('active');

        this.currentStep = stepNumber;
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // ============================================
    // Form Validation
    // ============================================

    validateName(name) {
        const trimmed = name.trim();
        if (trimmed.length < 2) {
            return { valid: false, message: 'Name must be at least 2 characters' };
        }
        if (!/^[a-zA-Z\s'-]+$/.test(trimmed)) {
            return { valid: false, message: 'Name can only contain letters, spaces, hyphens, and apostrophes' };
        }
        return { valid: true };
    }

    validatePhone(phone) {
        const trimmed = phone.trim();
        if (trimmed.length < 7) {
            return { valid: false, message: 'Please enter a valid phone number' };
        }
        if (!/^[0-9+\-\s\(\)]+$/.test(trimmed)) {
            return { valid: false, message: 'Phone number contains invalid characters' };
        }
        return { valid: true };
    }

    validateCode(code) {
        const trimmed = code.trim();
        if (trimmed.length < 1) {
            return { valid: false, message: 'Please enter a code' };
        }
        return { valid: true };
    }

    // ============================================
    // Step 2: User Details
    // ============================================

    handleUserDetails(event) {
        event.preventDefault();

        const fullName = document.getElementById('fullName').value;
        const phone = document.getElementById('phone').value;

        // Validate
        const nameValidation = this.validateName(fullName);
        const phoneValidation = this.validatePhone(phone);

        document.getElementById('nameError').textContent = nameValidation.valid ? '' : nameValidation.message;
        document.getElementById('phoneError').textContent = phoneValidation.valid ? '' : phoneValidation.message;

        if (!nameValidation.valid || !phoneValidation.valid) return;

        // Save data
        this.userData.fullName = fullName.trim();
        this.userData.phone = phone.trim();
        this.saveUserData();

        // Next step
        this.goToStep(3);
    }

    // ============================================
    // Step 3: Code Entry
    // ============================================

    handleCodeEntry(event) {
        event.preventDefault();

        const code = document.getElementById('verificationCode').value;
        const codeValidation = this.validateCode(code);

        document.getElementById('codeError').textContent = codeValidation.valid ? '' : codeValidation.message;

        if (!codeValidation.valid) return;

        // Save code
        this.userData.code = code.trim();
        this.userData.timestamp = new Date().toISOString();
        this.saveUserData();

        // Next step
        this.goToStep(4);
    }

    // ============================================
    // Step 4: Reward Process
    // ============================================

    startRewardProcess() {
        const processBtn = document.getElementById('processBtn');
        processBtn.disabled = true;
        processBtn.textContent = 'Processing...';

        // Simulate process stages
        const stages = [
            { item: 1, progress: 20, delay: 500 },
            { item: 2, progress: 50, delay: 1500 },
            { item: 3, progress: 80, delay: 2500 }
        ];

        stages.forEach(stage => {
            setTimeout(() => {
                this.completeProcessStage(stage.item, stage.progress);
            }, stage.delay);
        });

        // Complete and move to verification step
        setTimeout(() => {
            this.completeProcessStage(3, 100);
            setTimeout(() => {
                this.goToStep(5);
            }, 500);
        }, 3500);
    }

    // ============================================
    // Step 5: Robot Verification
    // ============================================

    handleVerification(event) {
        event.preventDefault();

        const mathAnswer = document.getElementById('mathQuestion').value;
        const countryAnswer = document.getElementById('countryQuestion').value;
        const daysAnswer = document.getElementById('daysQuestion').value;
        const selectedImages = document.querySelectorAll('.image-item.selected');
        
        // Check answers
        let isValid = true;
        let errorMessage = '';

        if (mathAnswer != '11') {
            isValid = false;
            errorMessage = 'Math answer is incorrect. ';
        }

        if (countryAnswer !== 'b') {
            isValid = false;
            errorMessage += 'Alphabet answer is incorrect. ';
        }

        if (daysAnswer != '7') {
            isValid = false;
            errorMessage += 'Days answer is incorrect. ';
        }

        // Check if correct car images are selected
        const carImages = document.querySelectorAll('.image-item[data-type="car"]');
        const selectedCarImages = document.querySelectorAll('.image-item[data-type="car"].selected');
        
        if (selectedCarImages.length !== carImages.length || selectedImages.length !== carImages.length) {
            isValid = false;
            errorMessage += 'Please select all car images only.';
        }

        if (!isValid) {
            alert('Verification failed: ' + errorMessage + ' Please try again.');
            return;
        }

        // Move to completion step
        this.goToStep(6);
        this.triggerConfetti();
    }

    completeProcessStage(itemNumber, progress) {
        const item = document.getElementById(`processItem${itemNumber}`);
        const progressBar = document.getElementById('processProgressBar');
        const progressPercent = document.getElementById('progressPercent');

        if (item) {
            item.classList.remove('active');
            item.classList.add('completed');
        }

        if (itemNumber < 3) {
            const nextItem = document.getElementById(`processItem${itemNumber + 1}`);
            if (nextItem) {
                nextItem.classList.add('active');
            }
        }

        progressBar.style.width = progress + '%';
        progressPercent.textContent = progress + '%';
    }

    // ============================================
    // Confetti Animation
    // ============================================

    triggerConfetti() {
        const container = document.getElementById('confetti-container');
        const confettiCount = 50;

        for (let i = 0; i < confettiCount; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';

            const colors = ['#25D366', '#1abc9c', '#10b981', '#ffffff', '#FFD700'];
            const randomColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.backgroundColor = randomColor;

            const randomLeft = Math.random() * 100;
            const randomDelay = Math.random() * 0.5;
            const randomDuration = 2 + Math.random() * 1;

            confetti.style.left = randomLeft + '%';
            confetti.style.top = '-10px';
            confetti.style.animationDelay = randomDelay + 's';
            confetti.style.animationDuration = randomDuration + 's';

            container.appendChild(confetti);

            setTimeout(() => confetti.remove(), (randomDelay + randomDuration) * 1000);
        }
    }

    // ============================================
    // Data Management
    // ============================================

    saveUserData() {
        const allUsers = this.getAllUsers();
        allUsers.push({
            ...this.userData,
            id: Date.now()
        });
        localStorage.setItem('whatsapprewards_users', JSON.stringify(allUsers));
    }

    loadUserData() {
        const saved = localStorage.getItem('whatsapprewards_current_user');
        if (saved) {
            this.userData = JSON.parse(saved);
        }
    }

    getAllUsers() {
        const data = localStorage.getItem('whatsapprewards_users');
        return data ? JSON.parse(data) : [];
    }

    resetForm() {
        // Clear current user
        localStorage.removeItem('whatsapprewards_current_user');
        this.userData = {
            fullName: '',
            phone: '',
            code: '',
            timestamp: null
        };

        // Reset form fields
        document.getElementById('fullName').value = '';
        document.getElementById('phone').value = '';
        document.getElementById('verificationCode').value = '';

        // Clear errors
        document.getElementById('nameError').textContent = '';
        document.getElementById('phoneError').textContent = '';
        document.getElementById('codeError').textContent = '';

        // Reset process items
        document.querySelectorAll('.process-item').forEach((item, index) => {
            item.classList.remove('completed', 'active');
            if (index === 0) item.classList.add('active');
        });

        // Reset progress bars
        document.querySelectorAll('.progress-fill').forEach(bar => {
            bar.style.width = index === 0 ? '25%' : '0%';
        });
        document.getElementById('progressPercent').textContent = '0%';

        // Reset process button
        const processBtn = document.getElementById('processBtn');
        processBtn.disabled = false;
        processBtn.textContent = 'Start Process';

        // Go back to step 1
        this.goToStep(1);
    }

    // ============================================
    // Event Listeners
    // ============================================

    attachEventListeners() {
        // Form submissions are handled inline in HTML
        // This method can be extended for additional listeners
    }
}

// ============================================
// Global Functions (for HTML onclick handlers)
// ============================================

let app;

document.addEventListener('DOMContentLoaded', () => {
    app = new WhatsAPPrewards();
});

function nextStep() {
    app.goToStep(app.currentStep + 1);
}

function prevStep() {
    app.goToStep(app.currentStep - 1);
}

function handleUserDetails(event) {
    app.handleUserDetails(event);
}

function handleCodeEntry(event) {
    app.handleCodeEntry(event);
}

function startRewardProcess() {
    app.startRewardProcess();
}

function handleVerification(event) {
    app.handleVerification(event);
}

function toggleImageSelection(element) {
    element.classList.toggle('selected');
}

function resetForm() {
    app.resetForm();
}
