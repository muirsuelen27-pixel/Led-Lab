const resistorRange = document.getElementById("resistorRange");
const resistorValue = document.getElementById("resistorValue");
const led = document.querySelector(".led");
const turnOnButton = document.getElementById("encender");
const turnOffButton = document.getElementById("apagar");

if (!resistorRange || !resistorValue || !led || !turnOnButton || !turnOffButton) {
    throw new Error("No se encontraron los elementos necesarios para controlar el LED.");
}

const minimum = Number(resistorRange.min);
const maximum = Number(resistorRange.max);
let ledIsOn = true;

if (!Number.isFinite(minimum) || !Number.isFinite(maximum) || maximum <= minimum) {
    throw new Error("El rango del control del LED no es válido.");
}

function updateLed() {
    const resistance = Number(resistorRange.value);
    const sliderPosition = Math.min(1, Math.max(0, (resistance - minimum) / (maximum - minimum)));
    const visualIntensity = 1 - sliderPosition;

    resistorValue.textContent = `${resistance} Ω`;

    if (!ledIsOn) {
        return;
    }

    const brightness = (0.72 + visualIntensity * 0.68).toFixed(2);
    const glow = `${16 + visualIntensity * 50}px`;
    led.style.setProperty("--led-brightness", brightness);
    led.style.setProperty("--led-glow", glow);
}

resistorRange.addEventListener("input", updateLed);
turnOnButton.addEventListener("click", () => {
    ledIsOn = true;
    led.classList.remove("apagado");
    updateLed();
});
turnOffButton.addEventListener("click", () => {
    ledIsOn = false;
    led.classList.add("apagado");
});

updateLed();
