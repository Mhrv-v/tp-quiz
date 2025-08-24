class QRCodeKiosk {
    constructor() {
        this.qrCodeElement = document.getElementById('qr-code');
        this.timerElement = document.getElementById('timer');
        this.interval = 3 * 60 * 1000; // 3 minutes in milliseconds
        this.timeRemaining = this.interval;
        this.isGenerating = false;
        
        this.init();
    }
    
    init() {
        this.generateQRCode();
        this.startTimer();
        this.setupAutoRefresh();
    }
    
    generateQRCode() {
        if (this.isGenerating) return;
        
        this.isGenerating = true;
        this.qrCodeElement.classList.add('loading');
        
        // Generate a unique identifier for this QR code
        const timestamp = Date.now();
        const randomId = Math.random().toString(36).substring(2, 15);
        const qrData = `kiosk://${timestamp}-${randomId}`;
        
        // Clear previous QR code
        this.qrCodeElement.innerHTML = '';
        
        // Generate new QR code
        QRCode.toCanvas(this.qrCodeElement, qrData, {
            width: 200,
            height: 200,
            margin: 2,
            color: {
                dark: '#333333',
                light: '#FFFFFF'
            }
        }, (error) => {
            if (error) {
                console.error('Error generating QR code:', error);
                this.qrCodeElement.innerHTML = '<div style="width: 200px; height: 200px; background: #f0f0f0; display: flex; align-items: center; justify-content: center; border-radius: 8px; color: #666;">QR Code Error</div>';
            }
            
            this.qrCodeElement.classList.remove('loading');
            this.isGenerating = false;
        });
        
        // Add a subtle entrance animation
        this.qrCodeElement.style.opacity = '0';
        this.qrCodeElement.style.transform = 'scale(0.9)';
        
        setTimeout(() => {
            this.qrCodeElement.style.transition = 'all 0.3s ease-out';
            this.qrCodeElement.style.opacity = '1';
            this.qrCodeElement.style.transform = 'scale(1)';
        }, 100);
    }
    
    startTimer() {
        const updateTimer = () => {
            const minutes = Math.floor(this.timeRemaining / 60000);
            const seconds = Math.floor((this.timeRemaining % 60000) / 1000);
            
            this.timerElement.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
            
            // Add visual feedback when time is running low
            if (this.timeRemaining <= 10000) { // Last 10 seconds
                this.timerElement.style.color = '#ff6b6b';
                this.timerElement.style.animation = 'pulse 0.5s ease-in-out infinite';
            } else {
                this.timerElement.style.color = 'white';
                this.timerElement.style.animation = 'none';
            }
            
            this.timeRemaining -= 1000;
            
            if (this.timeRemaining < 0) {
                this.timeRemaining = this.interval;
                this.generateQRCode();
            }
        };
        
        // Update timer every second
        setInterval(updateTimer, 1000);
        updateTimer(); // Initial call
    }
    
    setupAutoRefresh() {
        // Auto-refresh QR code every 3 minutes
        setInterval(() => {
            this.generateQRCode();
        }, this.interval);
    }
    
    // Method to manually refresh QR code (can be called from console for testing)
    refresh() {
        this.timeRemaining = this.interval;
        this.generateQRCode();
    }
}

// Initialize the kiosk when the page loads
document.addEventListener('DOMContentLoaded', () => {
    const kiosk = new QRCodeKiosk();
    
    // Add some interactive features
    document.addEventListener('keydown', (e) => {
        // Press 'R' to manually refresh QR code
        if (e.key.toLowerCase() === 'r') {
            kiosk.refresh();
        }
        
        // Press 'Space' to pause/resume timer (for demo purposes)
        if (e.key === ' ') {
            e.preventDefault();
            if (kiosk.timeRemaining > 0) {
                kiosk.timeRemaining = 0;
            } else {
                kiosk.timeRemaining = kiosk.interval;
            }
        }
    });
    
    // Add click to refresh functionality
    document.querySelector('.qr-container').addEventListener('click', () => {
        // Only refresh if clicking on the QR code area
        if (event.target.closest('.qr-wrapper')) {
            kiosk.refresh();
        }
    });
    
    // Add some ambient animations
    let mouseX = 0, mouseY = 0;
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX / window.innerWidth;
        mouseY = e.clientY / window.innerHeight;
        
        // Subtle parallax effect on the container
        const container = document.querySelector('.qr-container');
        const moveX = (mouseX - 0.5) * 10;
        const moveY = (mouseY - 0.5) * 10;
        
        container.style.transform = `translate(${moveX}px, ${moveY}px)`;
    });
    
    // Add welcome message
    console.log('🎯 QR Code Kiosk initialized!');
    console.log('💡 Press "R" to refresh QR code');
    console.log('💡 Press "Space" to reset timer');
    console.log('💡 Click on QR code area to refresh');
});

// Add some additional visual enhancements
document.addEventListener('DOMContentLoaded', () => {
    // Add subtle floating animation to the header
    const header = document.querySelector('.header');
    header.style.animation = 'float 6s ease-in-out infinite';
    
    // Add CSS for floating animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
        }
        
        .qr-container:hover {
            transform: translateY(-5px) scale(1.02);
            transition: all 0.3s ease;
        }
        
        .qr-container {
            transition: all 0.3s ease;
        }
    `;
    document.head.appendChild(style);
});