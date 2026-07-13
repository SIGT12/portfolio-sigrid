// 1. Declaramos la base de datos simulada del clima
const datosClima = {
    "asuncion": { ciudad: "Asunción", temp: 32, desc: "Soleado", humedad: 55, viento: 14, icono: "bi-sun-fill", color: "text-warning" },
    "ciudad del este": { ciudad: "Ciudad del Este", temp: 24, desc: "Soleado", humedad: 52, viento: 6, icono: "bi-sun-fill", color: "text-warning" },
    "luque": { ciudad: "Luque", temp: 28, desc: "Soleado", humedad: 55, viento: 10, icono: "bi-sun-fill", color: "text-warning" },
    "san lorenzo": { ciudad: "San Lorenzo", temp: 27, desc: "soleado", humedad: 56, viento: 10, icono: "bi-sun-fill", color: "text-warning" }
    
};



const inputCiudad = document.getElementById('input-ciudad');
const btnBuscar = document.getElementById('btn-buscar');
const contenedorClima = document.getElementById('contenedor-clima');
const estadoMensaje = document.getElementById('estado-mensaje');

const txtCiudad = document.getElementById('ciudad-nombre');
const txtDesc = document.getElementById('clima-descripcion');
const txtTemp = document.getElementById('clima-temperatura');
const txtHumedad = document.getElementById('clima-humedad');
const txtViento = document.getElementById('clima-viento');
const iconoClima = document.getElementById('clima-icono');


function buscarClima() {
    
    const ciudadBuscada = inputCiudad.value.trim().toLowerCase();

    if (ciudadBuscada === "") {
        alert("Escriba el nombre de una ciudad.");
        return;
    }

    
    if (datosClima[ciudadBuscada]) {
        const info = datosClima[ciudadBuscada];

        
        txtCiudad.textContent = info.ciudad;
        txtDesc.textContent = info.desc;
        txtTemp.textContent = info.temp + "°C";
        txtHumedad.textContent = info.humedad + "%";
        txtViento.textContent = info.viento + " km/h";

        
        iconoClima.className = `bi ${info.icono} icono-clima ${info.color}`;

        
        contenedorClima.classList.remove('d-none');
        estadoMensaje.classList.add('d-none');
    } else {
        
        contenedorClima.classList.add('d-none');
        estadoMensaje.classList.remove('d-none');
        estadoMensaje.innerHTML = `<i class="bi bi-exclamation-triangle text-danger fs-2 d-block mb-2"></i> Ciudad no encontrada. Intenta con Asunción, Ciudad del Este, Luque o San Lorenzo.`;
    }
}


btnBuscar.addEventListener('click', buscarClima);


inputCiudad.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        buscarClima();
    }
});