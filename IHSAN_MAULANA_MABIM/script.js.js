const form = document.querySelector("form");

form.addEventListener("submit", function (e) {
    if (!document.getElementById("username").value ||
        !document.getElementById("password").value) {
        e.preventDefault();
        alert("Username & Password wajib diisi");
    }
});
