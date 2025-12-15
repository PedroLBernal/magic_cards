const NUM_CARDS = 100;

const container = document.getElementById("bg-cards");
const viewportWidth = window.innerWidth;
const viewportHeight = window.innerHeight;

for (let i = 0; i < NUM_CARDS; i++) {
    const card_temp = document.createElement("div");
    card_temp.classList.add("bg-card");

    // Posición aleatoria (permitimos que se salgan un poco)
    const x = Math.random() * (viewportWidth + 200) - 100;
    const y = Math.random() * (viewportHeight + 267) - 133;

    // Rotación aleatoria
    const rotation = Math.random() * 360;

    card_temp.style.left = `${x}px`;
    card_temp.style.top = `${y}px`;
    card_temp.style.transform = `rotate(${rotation}deg)`;

    container.appendChild(card_temp);
}

