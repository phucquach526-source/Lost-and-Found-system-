 // Navigation buttons

 import { goToLostPage, goToFoundPage, validatePost } from "./functions.js";
let selectType = "";

document.getElementById("lost")?.addEventListener("click", () => {
    selectType = "lost";
});

document.getElementById("found")?.addEventListener("click", () => {
    selectType = "found";
});


document.getElementById("begin")?.addEventListener("click", () => {
    if (selectType === "lost") {
        window.location.href = goToLostPage();
    } else if (selectType === "found") {
        window.location.href = goToFoundPage();
    } else {
        alert("Please choose Found or Lost first");
    }
});

// Submit Found Item Form
const foundForm = document.getElementById('foundItemForm');
if (foundForm) {
    foundForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const contactInfo = document.getElementById('contactInfo').value.trim();
        const itemDescription = document.getElementById('itemDescription').value.trim();

        if (!validatePost(contactInfo, itemDescription)) {
            alert("Please fill in all fields.");
            return;
        }

        const response = await fetch('/posts/found', {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ contactInfo, itemDescription })
        });

        const data = await response.json();
        alert(data.message);
        window.location.href = "foundPage.html";
    });
}

// Submit Lost Item Form
const lostForm = document.getElementById('lostItemForm');
if (lostForm) {
    lostForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const contactInfo = document.getElementById("contactInfo").value.trim();
        const itemDescription = document.getElementById("itemDescription").value.trim();


        if (!validatePost(contactInfo, itemDescription)) {
            alert("Please fill in all fields.");
            return;
        }
        const res = await fetch("/posts/lost", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ contactInfo, itemDescription })
        });

        const data = await res.json();
        alert(data.message);
        window.location.href = "lostPage.html";
    });
}
