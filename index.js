const Celsius = document.getElementById('Celsius');
const Fahrenheit = document.getElementById('Fahrenheit');
const Kelvin = document.getElementById('Kelvin');
if (Celsius !== null && Celsius instanceof HTMLInputElement) {
    Celsius.addEventListener('input', function () {
        if (Fahrenheit !== null && Fahrenheit instanceof HTMLInputElement) {
            Fahrenheit.value = (Number(Celsius.value) + 32).toFixed(2);
        }
        if (Kelvin !== null && Kelvin instanceof HTMLInputElement) {
            Kelvin.value = (Number(Celsius.value) + 273.15).toFixed(2);
        }
    });
}
if (Fahrenheit !== null && Fahrenheit instanceof HTMLInputElement) {
    Fahrenheit.addEventListener('input', function () {
        if (Celsius !== null && Celsius instanceof HTMLInputElement) {
            Celsius.value = (Number(Fahrenheit.value) - 32 * 5 / 9).toFixed(2);
        }
        if (Kelvin !== null && Kelvin instanceof HTMLInputElement) {
            Kelvin.value = (Number(Fahrenheit.value) - 32 * 5 / 9 + 273.15).toFixed(2);
        }
    });
}
if (Kelvin !== null && Kelvin instanceof HTMLInputElement) {
    Kelvin.addEventListener('input', function () {
        if (Celsius !== null && Celsius instanceof HTMLInputElement) {
            Celsius.value = (Number(Kelvin.value) - 273.15).toFixed(2);
        }
        if (Fahrenheit !== null && Fahrenheit instanceof HTMLInputElement) {
            Fahrenheit.value = (Number(Kelvin.value) - 273.15 * 9 / 5 + 32).toFixed(2);
        }
    });
}
export {};
//# sourceMappingURL=index.js.map