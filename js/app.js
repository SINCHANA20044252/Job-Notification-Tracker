/*
  KodNest Premium Build System - Interaction Logic
*/

document.addEventListener('DOMContentLoaded', () => {
    // Select Elements
    const btnItWorked = document.getElementById('btn-it-worked');
    const inputFields = document.querySelectorAll('input, textarea');

    // Add subtle interaction effects
    if (btnItWorked) {
        btnItWorked.addEventListener('click', () => {
            // Visualize success state momentarily
            const originalText = btnItWorked.innerText;
            const originalBg = btnItWorked.style.backgroundColor;
            
            btnItWorked.innerText = 'Success!';
            btnItWorked.style.backgroundColor = 'var(--color-success)';
            btnItWorked.style.borderColor = 'var(--color-success)';
            
            setTimeout(() => {
                btnItWorked.innerText = originalText;
                btnItWorked.style.backgroundColor = '';
                btnItWorked.style.borderColor = '';
            }, 1000);
        });
    }

    // Input Focus Enhancement (Optional, as CSS handles most)
    inputFields.forEach(input => {
        input.addEventListener('focus', () => {
            // Could add logging or specific analytics here
            // For now, relying on CSS :focus state for visual feedback
        });
    });

    console.log('KodNest Premium Build System: Initialized');
});
