const fileInput = document.getElementById("fileInput");

// -------- UPLOAD FUNCTION -------- //
function upload() {
    let file = fileInput.files[0];

    // 🔒 Validation
    if (!file) {
        alert("Please select an image first!");
        return;
    }

    let formData = new FormData();
    formData.append("image", file);

    let loader = document.getElementById("loader");
    loader.classList.remove("hidden");

    fetch("/upload", {
        method: "POST",
        body: formData
    })
    .then(res => {
        if (!res.ok) {
            throw new Error("Server error: " + res.status);
        }
        return res.json();
    })
    .then(data => {
        console.log("UPLOAD RESPONSE:", data);

        // 🔒 Ensure valid response
        if (!data || !data.metrics) {
            throw new Error("Invalid response from backend");
        }

        // 💾 Save data
        localStorage.setItem("data", JSON.stringify(data));

        // ⏳ Small delay for smooth UX
        setTimeout(() => {
            window.location.href = "/dashboard";
        }, 300);
    })
    .catch(err => {
        console.error("UPLOAD ERROR:", err);
        alert("Upload failed. Please try again.");
    })
    .finally(() => {
        loader.classList.add("hidden"); // ✅ always hide loader
    });
}

// -------- NAVIGATION FUNCTION -------- //
function go(url) {
    document.body.style.transition = "opacity 0.3s ease";
    document.body.style.opacity = 0;

    setTimeout(() => {
        window.location.href = url;
    }, 250);
}