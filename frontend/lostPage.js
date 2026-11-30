async function loadLostPosts() {
    const table = document.getElementById("postTableBody");

    const response = await fetch("/posts/lost");
    const posts = await response.json();

    posts.forEach(post => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${post.itemDescription}</td>
            <td>${post.contactInfo}</td>
            <td>${post.date}</td>
        `;
        table.appendChild(row);
    });
}

window.onload = loadLostPosts;
