const form = document.querySelector('form');
const msg = document.getElementById("form-message")
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
if (form && msg && nameInput && emailInput) {
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        const email = emailInput.value.trim();
        const name = nameInput.value.trim();
        if (name === "") {
            msg.textContent = "Please enter your name.";
        }
        else if (email === "") {
            msg.textContent = "Please enter your email.";
        } else if (!email.includes("@")) {
            msg.textContent = "Please enter a valid email.";
        } else {
            msg.textContent = "Your replies have been sent"
        }
    })
}
async function loadChefs(){
const chefDisplay = document.getElementById("chef's-list");
    if (!chefDisplay) return;

     chefDisplay.textContent = "Loading our guest pastry chefs...";
    try{
        const response = await fetch ('https://jsonplaceholder.typicode.com/users');

    if (!response.ok) {
    throw new Error (`Something went wrong. Status: ${response.status}`);
    }
     const chefs = await response.json();

    chefDisplay.innerHTML = chefs
        .map(chef => `<div class= "card"><h4>${chef.name}</h4></div>`)
        .join(" ");

} catch (err) {
         chefDisplay.textContent = "We're havng trouble loading our chef roster right now." +
             " Please check back soon!";
}
}
loadChefs();



