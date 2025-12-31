async function loadLocations() {
    let res = await fetch("http://localhost:3000/locations");
    let data = await res.json();
    
    let locations = data.nodes;
    
    // Store coords & colors for map page
    localStorage.setItem("coords", JSON.stringify(data.coords));
    localStorage.setItem("colors", JSON.stringify(data.colors));

    const dropdown = document.getElementById("destination");

    locations.forEach((loc, index) => {
        let opt = document.createElement("option");
        opt.value = index;
        opt.textContent = loc;
        dropdown.appendChild(opt);
    });
}

function navigate() {
    let dropdown = document.getElementById("destination");
    
    if (dropdown.selectedIndex === -1) {
        alert("Please select a destination");
        return;
    }

    let dest = dropdown.value;
    localStorage.setItem("destination", dest);
    window.location.href = "map.html";
}

window.onload = loadLocations;
