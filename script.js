let Celsius = document.getElementById('Celsius');
let Fahrenheit = document.getElementById('Fahrenheit');
let Kelvin = document.getElementById('Kelvin');

Celsius.addEventListener('input', function (){
    if(Celsius.value !== null ){
        Fahrenheit.value = (Number(Celsius.value) + Number(32)).toFixed(2);
        Kelvin.value = (Number(Celsius.value) + Number(273.15)).toFixed(2);

    }

});

Fahrenheit.addEventListener('input', function (){
    if (Fahrenheit.value !== null){
        Celsius.value = (Number(Fahrenheit.value -Number(32)) * Number(5/9)).toFixed(2);
        Kelvin.value = (Number(Fahrenheit.value - Number(32)) * Number(5/9) + Number(273.15)).toFixed(2);
    }
});

Kelvin.addEventListener('input', function (){
    if (Kelvin.value !== null){
        Celsius.value = ((Number(Kelvin.value) - Number(273.15)).toFixed(2));
        Fahrenheit.value = (Number(Kelvin.value - Number(273.15)) * Number(9/5) + Number(32)).toFixed(2);
    }
});