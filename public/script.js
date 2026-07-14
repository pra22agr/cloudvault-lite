const fileList = document.getElementById("fileList");

async function loadFiles() {
    const response = await fetch("/files");
    const files = await response.json();

    fileList.innerHTML = "";

    files.forEach(file => {
        displayFile(file);
    });
}

function displayFile(file) {

    const div = document.createElement("div");

    div.className = "file";

    div.innerHTML = `
        <div>
            <h3>${file.name}</h3>
            <p>Type: ${file.type}</p>
            <p>Size: ${file.size}</p>
        </div>

        <button class="deleteBtn">Delete</button>
    `;

    div.querySelector("button").addEventListener("click", async () => {

        await fetch(`/files/${file.id}`, {
            method: "DELETE"
        });

        loadFiles();
    });

    fileList.appendChild(div);
}

document.getElementById("addBtn").addEventListener("click", async () => {

    const name = document.getElementById("name").value;
    const type = document.getElementById("type").value;
    const size = document.getElementById("size").value;

    if (!name || !type || !size) {
        alert("Please fill all fields");
        return;
    }

    await fetch("/files", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name,
            type,
            size
        })
    });

    document.getElementById("name").value = "";
    document.getElementById("type").value = "";
    document.getElementById("size").value = "";

    loadFiles();
});

loadFiles();