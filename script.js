function showFile() {
    const input = document.getElementById("fileInput");
    const result = document.getElementById("result");

    if (input.files.length > 0) {
        const file = input.files[0];

        result.innerHTML =
            "File Name: " + file.name +
            "<br>File Size: " + file.size + " bytes" +
            "<br>File Type: " + file.type;
    } else {
        result.textContent = "Please select a file first.";
    }
}
