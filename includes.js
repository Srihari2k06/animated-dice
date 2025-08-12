const dice = document.getElementById('dice');

    function toggleSpin() {
        dice.style.animationPlayState =
            dice.style.animationPlayState === 'paused' ? 'running' : 'paused';
    }

    // Works for both click and touch
    dice.addEventListener('click', toggleSpin);
    dice.addEventListener('touchstart', toggleSpin);