async function login() {
    const regno = document.getElementById("regno").value.trim();

    let response = await fetch("http://localhost:3000/login", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({regno})
    });

    let data = await response.json();

    if (data.success) {
        window.location.href = "home.html";
    } else {
        document.getElementById("login-msg").innerText = "Invalid Registration Number!";
    }
}
