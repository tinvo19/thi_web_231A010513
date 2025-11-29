document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Thư viện ảnh đơn giản ---
    const mainImage = document.getElementById('main-product-image');
    const thumbnails = document.querySelectorAll('.thumbnail');

    // Thiết lập ảnh đầu tiên là active
    if (thumbnails.length > 0) {
        thumbnails[0].classList.add('active');
    }

    thumbnails.forEach(thumbnail => {
        thumbnail.addEventListener('click', () => {
            const newImageSrc = thumbnail.getAttribute('data-image');
            
            // 1.1 Cập nhật ảnh lớn
            mainImage.style.opacity = '0'; // Hiệu ứng mờ trước khi thay đổi
            setTimeout(() => {
                mainImage.src = newImageSrc;
                mainImage.style.opacity = '1'; // Hiệu ứng hiện sau khi thay đổi
            }, 300); // Chờ 300ms cho hiệu ứng transition

            // 1.2 Cập nhật trạng thái active của thumbnail
            thumbnails.forEach(t => t.classList.remove('active'));
            thumbnail.classList.add('active');
        });
    });

    // --- 2. Scroll Effect cho Header ---
    const header = document.querySelector('.main-header');
    
    const handleScroll = () => {
        // Thêm class 'scrolled' khi cuộn xuống (ví dụ: hơn 50px)
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleScroll);

    // --- 3. Tư duy sáng tạo: Scroll Animation (Intersection Observer) ---
    const featureItems = document.querySelectorAll('.feature-item');

    // Tùy chọn cho Intersection Observer
    const observerOptions = {
        root: null, // Dùng viewport làm root
        rootMargin: '0px',
        threshold: 0.2 // Kích hoạt khi 20% phần tử hiển thị
    };

    const observerCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Thêm class để kích hoạt animation CSS
                entry.target.classList.add('animated');
                // Ngừng quan sát sau khi đã animation để tiết kiệm tài nguyên
                observer.unobserve(entry.target);
            }
        });
    };

    const featureObserver = new IntersectionObserver(observerCallback, observerOptions);

    featureItems.forEach(item => {
        featureObserver.observe(item);
    });
});
// Thêm logic cho Bài 02 
if (document.getElementById('game-container')) {
    
    // --- Giải thích logic tư duy ---
    /* 1. Generate Random: 
        Sử dụng Math.random() để tạo số thực ngẫu nhiên [0, 1). 
        Công thức tạo số nguyên ngẫu nhiên trong khoảng [min, max] là:
        Math.floor(Math.random() * (max - min + 1)) + min;
        Ở đây: min=50, max=150.
        Số ngẫu nhiên: Math.floor(Math.random() * (150 - 50 + 1)) + 50; 
                      = Math.floor(Math.random() * 101) + 50;
    
    2. Xử lý Input (Đảm bảo số nguyên và trong phạm vi):
        - Sử dụng <input type="number" min="50" max="150"> trong HTML để hạn chế lỗi nhập.
        - Khi lấy giá trị từ JS: Dùng parseInt(input.value) để đảm bảo là số nguyên.
        - **Quan trọng:** Kiểm tra giá trị nhập vào (isNaN, khoảng min/max) trước khi so sánh để tránh lỗi logic và thông báo cho người dùng. 
    */

    const minNumber = 50;
    const maxNumber = 150;
    let targetNumber = generateRandomNumber(minNumber, maxNumber);
    let attempts = 0;
    let isGameOver = false;

    const guessInput = document.getElementById('guess-input');
    const guessButton = document.getElementById('guess-button');
    const message = document.getElementById('message');
    const attemptsSpan = document.getElementById('attempts');
    const restartButton = document.getElementById('restart-button');
    const confettiContainer = document.getElementById('confetti-container');

    function generateRandomNumber(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }
    
    function checkGuess() {
        if (isGameOver) return;
        
        const guess = parseInt(guessInput.value);
        
        // --- Xử lý input để tránh lỗi ---
        if (isNaN(guess) || guess < minNumber || guess > maxNumber) {
            message.textContent = `❌ Vui lòng nhập một số hợp lệ trong khoảng ${minNumber} - ${maxNumber}.`;
            return;
        }

        attempts++;
        attemptsSpan.textContent = attempts;

        if (guess === targetNumber) {
            message.textContent = `🥳 Chúc mừng! Bạn đã đoán đúng số ${targetNumber} trong ${attempts} lần thử.`;
            isGameOver = true;
            guessButton.disabled = true;
            restartButton.style.display = 'block';
            
            // Hiển thị Confetti
            launchConfetti();

        } else if (guess < targetNumber) {
            message.textContent = '📉 Quá thấp! Hãy thử lại.';
        } else {
            message.textContent = '📈 Quá cao! Hãy thử lại.';
        }

        guessInput.value = ''; // Xóa input sau khi đoán
        guessInput.focus();
    }

    function restartGame() {
        targetNumber = generateRandomNumber(minNumber, maxNumber);
        attempts = 0;
        isGameOver = false;
        attemptsSpan.textContent = attempts;
        message.textContent = '';
        guessInput.value = '';
        guessButton.disabled = false;
        restartButton.style.display = 'none';
        
        // Xóa Confetti
        confettiContainer.innerHTML = '';
        guessInput.focus();
    }
    
    // --- Confetti Animation đơn giản bằng CSS ---
    function launchConfetti() {
        const colors = ['#f00', '#0f0', '#00f', '#ff0', '#0ff', '#f0f'];
        const numConfetti = 50;
        confettiContainer.innerHTML = ''; // Xóa cái cũ

        for (let i = 0; i < numConfetti; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            
            // Vị trí ngẫu nhiên trên màn hình
            confetti.style.left = `${Math.random() * 100}vw`; 
            confetti.style.animationDelay = `${Math.random() * 0.5}s`;
            confettiContainer.appendChild(confetti);
        }
        
        // Tự động xóa confetti sau 4 giây
        setTimeout(() => {
            confettiContainer.innerHTML = '';
        }, 4000);
    }

    guessButton.addEventListener('click', checkGuess);
    restartButton.addEventListener('click', restartGame);
    
    // Cho phép dùng phím Enter để đoán
    guessInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !isGameOver) {
            checkGuess();
        }
    });

    // Bắt đầu game khi load
    guessInput.focus(); 
}