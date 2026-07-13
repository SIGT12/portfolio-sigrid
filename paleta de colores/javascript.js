// Seleccionamos los elementos del DOM
const sliderRojo = document.getElementById('rojo');
const sliderVerde = document.getElementById('verde');
const sliderAzul = document.getElementById('azul');

const txtRojo = document.getElementById('val-rojo');
const txtVerde = document.getElementById('val-verde');
const txtAzul = document.getElementById('val-azul');

const visorColor = document.getElementById('visor-color');
const codigoHex = document.getElementById('codigo-hex');
const btnCopiar = document.getElementById('btn-copiar');
const alertaCopiado = document.getElementById('alerta-copiado');


function componenteToHex(c) {
    let hex = parseInt(c).toString(16);
    return hex.length == 1 ? "0" + hex : hex;
}


function actualizarColor() {
    const r = sliderRojo.value;
    const g = sliderVerde.value;
    const b = sliderAzul.value;

    
    txtRojo.innerText = r;
    txtVerde.innerText = g;
    txtAzul.innerText = b;

    
    visorColor.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;

    
    const hexColor = "#" + componenteToHex(r) + componenteToHex(g) + componenteToHex(b);
    codigoHex.value = hexColor.toUpperCase();
}


sliderRojo.addEventListener('input', actualizarColor);
sliderVerde.addEventListener('input', actualizarColor);
sliderAzul.addEventListener('input', actualizarColor);


btnCopiar.addEventListener('click', () => {
    
    navigator.clipboard.writeText(codigoHex.value).then(() => {
        
        alertaCopiado.classList.remove('d-none');
        
        
        setTimeout(() => {
            alertaCopiado.classList.add('d-none');
        }, 2000);
    }).catch(err => {
        console.error('Error al copiar: ', err);
    });
});


actualizarColor();