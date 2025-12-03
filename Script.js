document.getElementById("loginForm").addEventListener("submit", function(e){
    e.preventDefault();

    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();

    if(email === "" || password === ""){
        alert("Todos los campos son obligatorios");
        return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailRegex.test(email)){
        alert("Correo inválido");
        return;
    }

    localStorage.setItem("userEmail", email);
    mostrarApp();
});


function mostrarApp(){
    document.getElementById("login-section").style.display = "none";
    document.getElementById("app-section").style.display = "block";
    document.getElementById("user-email").innerText = localStorage.getItem("userEmail");
}


if(localStorage.getItem("userEmail")){
    mostrarApp();
}


const licenses = {};

function addLicense(name, price) {
    let qtyInput = {
        "Básica": document.getElementById("basic-qty"),
        "Estándar": document.getElementById("standard-qty"),
        "Premium": document.getElementById("premium-qty")
    }[name];

    let quantity = parseInt(qtyInput.value);
    if(quantity <= 0) return;

    if(licenses[name]){
        licenses[name].quantity += quantity;
    } else {
        licenses[name] = { price: price, quantity: quantity };
    }

    updateTable();
    updateTotals();
}

function updateTable(){
    const tbody = document.querySelector("#license-summary tbody");
    tbody.innerHTML = "";

    Object.entries(licenses).forEach(([name, item]) => {
        let row = document.createElement("tr");
        row.innerHTML = `
            <td>${name}</td>
            <td>${item.quantity}</td>
            <td>$${item.price}</td>
            <td>$${item.price * item.quantity}</td>
        `;
        tbody.appendChild(row);
    });
}

function updateTotals(){
    let subtotal = Object.values(licenses)
        .reduce((sum, item) => sum + item.price * item.quantity, 0);

    let iva = subtotal * 0.19;
    let total = subtotal + iva;

    document.getElementById("subtotal").innerText = `$${subtotal.toFixed(2)}`;
    document.getElementById("iva").innerText = `$${iva.toFixed(2)}`;
    document.getElementById("total").innerText = `$${total.toFixed(2)}`;
}


function logout(){
    localStorage.removeItem("userEmail");
    location.reload();
}