document.addEventListener('DOMContentLoaded', () => {
    const addBtn = document.getElementById('add-btn');
    const modal = document.getElementById('modal');
    const cancelBtn = document.getElementById('cancel-btn');
    const saveBtn = document.getElementById('save-btn');
    const memoInput = document.getElementById('memo-input');
    const memoContainer = document.getElementById('memo-container');
    const colorOptions = document.querySelectorAll('.color-option');
    
    let selectedColor = '#fff9c4'; // Default color

    // Function to open modal
    addBtn.addEventListener('click', () => {
        modal.classList.remove('hidden');
        memoInput.focus();
    });

    // Function to close modal
    const closeModal = () => {
        modal.classList.add('hidden');
        memoInput.value = '';
        // Reset color selection
        document.querySelector('.color-option.selected')?.classList.remove('selected');
        colorOptions[0].classList.add('selected');
        selectedColor = '#fff9c4';
    };

    cancelBtn.addEventListener('click', closeModal);

    // Close on outside click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    // Color selection
    colorOptions.forEach(option => {
        option.addEventListener('click', () => {
            document.querySelector('.color-option.selected')?.classList.remove('selected');
            option.classList.add('selected');
            selectedColor = option.dataset.color;
        });
    });

    // Save memo
    saveBtn.addEventListener('click', () => {
        const text = memoInput.value.trim();
        if (text) {
            createMemo(text, selectedColor);
            closeModal();
        }
    });

    function createMemo(text, color) {
        const memo = document.createElement('div');
        memo.classList.add('memo-card');
        
        // Random rotation for natural feel
        const rotation = Math.floor(Math.random() * 6) - 3; // -3 to 3 degrees
        memo.style.setProperty('--rotation', `${rotation}deg`);
        memo.style.backgroundColor = color;
        
        const date = new Date().toLocaleDateString('ko-KR', {
            year: 'numeric',
            month: 'numeric',
            day: 'numeric'
        });

        memo.innerHTML = `
            <div class="memo-content">${text.replace(/\n/g, '<br>')}</div>
            <div class="memo-footer">
                <span class="date">${date}</span>
            </div>
        `;

        // Add some animation when adding
        memo.animate([
            { transform: 'scale(0.8)', opacity: 0 },
            { transform: `scale(1) rotate(${rotation}deg)`, opacity: 1 }
        ], {
            duration: 300,
            easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)'
        });

        memoContainer.prepend(memo);
    }
});
