document.addEventListener("DOMContentLoaded", function () {
    // Select all file input elements, drop zones, and image preview elements
    const fileInputs = Array.from(document.getElementsByClassName('failas'));
    const dropZones = Array.from(document.getElementsByClassName('filedrop'));
    const imagePreviews = Array.from(document.getElementsByClassName('image-preview'));

    // Loop through each drop zone and bind events to corresponding input and preview
    dropZones.forEach((dropZone, index) => {
        const fileInput = fileInputs[index];
        const imagePreview = imagePreviews[index];

        // Dragover event to give visual feedback
        dropZone.addEventListener('dragover', function (event) {
            event.preventDefault(); // Prevent default drag behavior
            dropZone.classList.add('dragover'); // Add dragover visual feedback
        });

        // Dragleave event to remove visual feedback
        dropZone.addEventListener('dragleave', function () {
            dropZone.classList.remove('dragover'); // Remove dragover feedback
        });

        // Drop event to handle dropped files
        dropZone.addEventListener('drop', function (event) {
            event.preventDefault(); // Prevent default browser behavior
            dropZone.classList.remove('dragover'); // Remove visual feedback

            const files = event.dataTransfer.files; // Get the dropped files
            if (files.length > 0) {
                fileInput.files = files; // Set the files to the input
                previewImage(files[0], imagePreview, dropZone); // Preview the first file
            }
        });

        // Click event to trigger file input dialog
        dropZone.addEventListener('click', function () {
            fileInput.click(); // Open the file dialog
        });

        // Change event to handle file selection
        fileInput.addEventListener('change', function () {
            if (fileInput.files.length > 0) {
                previewImage(fileInput.files[0], imagePreview, dropZone); // Preview the selected file
            }
        });
    });

    // Image preview function
    function previewImage(file, imagePreview, dropZone) {
        // Check if the file is an image
        if (file && file.type.startsWith('image/')) {
            const reader = new FileReader();

            reader.onload = function (e) {
                imagePreview.src = e.target.result; // Set the image preview source
                imagePreview.style.display = 'block'; // Show the image preview
                dropZone.style.padding = '0px'; // Adjust padding if needed
            };

            reader.readAsDataURL(file); // Read the image file as a data URL
        } else {
            alert('Please select a valid image file.'); // Notify the user if the file is invalid
        }
    }
});

document.addEventListener("DOMContentLoaded", function() {
    // Get the elements by ID
    const fileInput = document.getElementById('failas');
    const dropZone = document.getElementById('filedrop');
    const imagePreview = document.getElementById('image-preview');

    // Handle the dragover event (when files are dragged over the drop zone)
    dropZone.addEventListener('dragover', function(event) {
        event.preventDefault(); // Prevent default behavior
        dropZone.classList.add('dragover'); // Add class for visual feedback
    });

    // Handle the dragleave event (when files are dragged out of the drop zone)
    dropZone.addEventListener('dragleave', function(event) {
        dropZone.classList.remove('dragover'); // Remove visual feedback class
    });

    // Handle the drop event (when files are dropped in the drop zone)
    dropZone.addEventListener('drop', function(event) {
        event.preventDefault(); // Prevent default browser behavior
        dropZone.classList.remove('dragover'); // Remove visual feedback class

        const files = event.dataTransfer.files; // Get the dropped files
        if (files.length > 0) {
            fileInput.files = files; // Manually set the files to the input
            previewImage(files[0]); // Call the image preview function with the first file
        }
    });

    // Handle the click event to trigger the file input dialog
    dropZone.addEventListener('click', function() {
        fileInput.click(); // Trigger file input on click
    });

    // Handle the file input change event
    fileInput.addEventListener('change', function(event) {
        if (fileInput.files.length > 0) {
            previewImage(fileInput.files[0]); // Call image preview when file is selected
        }
    });

    // Image preview function
    function previewImage(file) {
        // Check if the file is an image
        if (file && file.type.startsWith('image/')) {
            const reader = new FileReader();

            reader.onload = function(e) {
                imagePreview.src = e.target.result;
                imagePreview.style.display = 'block'; // Show image preview
                dropZone.style.paddingBottom = "0px"; // Adjust drop zone padding
            };

            reader.readAsDataURL(file); // Read the image file as a data URL
        } else {
            alert('Please select a valid image file.');
        }
    }
});
document.addEventListener("DOMContentLoaded", function (){
    let taip=document.getElementById("palikti");
    let ne=document.getElementById("nepalikti");
    let lforim=document.getElementById("lforim");
    taip.addEventListener("click",function(){
        lforim.style.display="none";
    })
    ne.addEventListener("click",function(){
        lforim.style.display="inline-block";
    })
})
