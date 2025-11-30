// Select all the "Select Plan" buttons
const buttons = document.querySelectorAll("button");

// Loop through each button and add a click event
buttons.forEach(button => {
    button.addEventListener("click", () => {
        alert(`You selected the ${button.parentElement.querySelector("h2").textContent} plan!`);
    });
});

const toggle = document.getElementById('price-toggle');
const prices = document.querySelectorAll('.price');

toggle.addEventListener('change', () => {
    prices.forEach(price => {
        const monthly = price.dataset.monthly;
        const yearly = price.dataset.yearly;
        price.textContent = toggle.checked 
            ? `$${yearly}/yr`
            : `$${monthly}/mo`;
    });
});
