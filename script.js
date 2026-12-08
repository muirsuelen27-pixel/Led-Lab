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
let wasAtMaximum = Number(resistorRange.value) >= maximum;
let explosionAnimation = null;
let ledIsOn = true;

if (!Number.isFinite(minimum) || !Number.isFinite(maximum) || maximum <= minimum) {
    throw new Error("El rango del control del LED no es válido.");
}

function updateLed(allowExplosion = true) {
    const value = Number(resistorRange.value);
    const intensity = Math.min(1, Math.max(0, (value - minimum) / (maximum - minimum)));
    const atMaximum = value >= maximum;
    const brightness = ledIsOn ? (0.72 + intensity * 0.68).toFixed(2) : "0.38";
    const glow = ledIsOn ? `${16 + intensity * 50}px` : "0px";

    resistorValue.textContent = String(value);
    led.classList.toggle("apagado", !ledIsOn);
    led.style.setProperty("--led-brightness", brightness);
    led.style.setProperty("--led-glow", glow);

    if (ledIsOn && allowExplosion && atMaximum && !wasAtMaximum) {
        triggerExplosion(brightness, glow);
    }

    wasAtMaximum = atMaximum;
}

function triggerExplosion(brightness, glow) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    if (explosionAnimation) {
        explosionAnimation.cancel();
    }

    led.classList.remove("explosion");
    void led.offsetWidth;
    led.classList.add("explosion");

    const normalShadow = `0 0 ${glow} rgba(255, 75, 102, 0.52), inset 0 2px 7px rgba(255, 255, 255, 0.48)`;
    explosionAnimation = led.animate([
        { offset: 0, transform: "scale(1)", filter: `brightness(${brightness})`, boxShadow: normalShadow },
        { offset: 0.24, transform: "scale(1.22)", filter: "brightness(2.2)", boxShadow: "0 0 56px rgba(255, 245, 180, 0.95), 0 0 100px rgba(255, 75, 102, 0.9)" },
        { offset: 0.58, transform: "scale(0.92)", filter: "brightness(1.35)" },
        { offset: 1, transform: "scale(1)", filter: `brightness(${brightness})`, boxShadow: normalShadow }
    ], { duration: 650, easing: "ease-out" });

    explosionAnimation.onfinish = () => {
        led.classList.remove("explosion");
        explosionAnimation = null;
    };
}

resistorRange.addEventListener("input", () => updateLed());
turnOnButton.addEventListener("click", () => {
    ledIsOn = true;
    updateLed(false);
});
turnOffButton.addEventListener("click", () => {
    ledIsOn = false;
    if (explosionAnimation) {
        explosionAnimation.cancel();
        explosionAnimation = null;
    }
    led.classList.remove("explosion");
    updateLed(false);
});

updateLed();
