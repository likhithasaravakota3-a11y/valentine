function nextScreen(screenNumber) {
    // Hide all screens
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    // Show the target screen
    document.getElementById('screen' + screenNumber).classList.add('active');
}

function moveButton() {
    const btn = document.getElementById('noBtn');
    // Calculate random position within the window
    const x = Math.random() * (window.innerWidth - btn.offsetWidth);
    const y = Math.random() * (window.innerHeight - btn.offsetHeight);
    
    btn.style.left = x + "px";
    btn.style.top = y + "px";
    
    // Optional: Change the text of the 'No' button
    const messages = ["Are you sure?", "Think again!", "Pleease?", "You're clicking the wrong one!"];
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    btn.innerText = randomMessage;
}

function wrongAnswer(button) {
    button.innerText = "Try again! ❌";
    button.style.backgroundColor = "#555";
}