const body = document.getElementsByTagName("body")[0];

// Regular color change
function changeColor(color) {
    body.style.backgroundColor = color;
}

// Random color with reset after 5 seconds
function randomColor() {
    // Generate random color
    const red = Math.round(Math.random() * 255);
    const green = Math.round(Math.random() * 255);
    const blue = Math.round(Math.random() * 255);
    const color = `rgb(${red}, ${green}, ${blue})`;

    // Change background color
    body.style.backgroundColor = color;

    // Save the original HTML to restore later
    const originalHTML = body.innerHTML;

    // Clear the body and show only one message
    body.innerHTML = "";
    const message = document.createElement("h1");
    message.textContent = "🎨 New Random Color, so random like Ahsen's emotions";
    message.style.color = "white";
    message.style.textAlign = "center";
    message.style.marginTop = "40vh";
    body.appendChild(message);

    // After 5 seconds, restore the original page
    setTimeout(() => {
        body.innerHTML = originalHTML;
        // Reconnect the JS functions to the new buttons
        const script = document.createElement("script");
        script.src = "index.js";
        body.appendChild(script);
    }, 5000);
}
