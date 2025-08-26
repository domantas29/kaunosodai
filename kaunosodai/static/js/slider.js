
document.addEventListener("DOMContentLoaded", function () {
    // Select the image element
    const image = document.getElementById("image");
    if (!image) {
        console.error("Nerasta");
        return;
    }

    // Function to check orientation and update the image display
    function updateImageDisplay() {
        const orientation = screen.orientation?.type || window.orientation;

        if (orientation === "portrait-primary" || orientation === "portrait-secondary" || orientation === 0 || orientation === 180) {
            image.style.display = "block"; // Show image in portrait mode
        } else {
            image.style.display = "none"; // Hide image in landscape mode
        }
    }

    // Initial check
    updateImageDisplay();

    // Add event listener for orientation changes
    window.addEventListener("orientationchange", updateImageDisplay);
});
