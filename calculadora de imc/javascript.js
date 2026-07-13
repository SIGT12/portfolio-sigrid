const btnCalcular=document.getElementById('btn-calcular');
const inputPeso=document.getElementById('peso');
const inputEstatura=document.getElementById('estatura');

const zonaResultado = document.getElementById('resultado-zona');
const txtResultadoNum = document.getElementById('resultado-num');
const alertaResultado = document.getElementById('resultado-alerta');

btnCalcular.addEventListener('click' , ()=> {
const peso= parseFloat(inputPeso.value);
const estatura= parseFloat(inputEstatura.value);    


    if (isNaN(peso) || isNaN(estatura) || peso <= 0 || estatura <= 0) {
        alert('Ingrese valores válidos de peso y estatura.');
        return;    
    }

   
    const imc = peso / (estatura * estatura);

    
    txtResultadoNum.value = imc.toFixed(1);

   
    zonaResultado.classList.remove('d-none');

    
    alertaResultado.className = 'alert mt-3 text-center fw-bold';

    
    if (imc < 18.5) {
        alertaResultado.textContent = "Clasificación: Bajo peso";
        alertaResultado.classList.add('alert-warning'); 
    }
    else if (imc >= 18.5 && imc < 25) {
        alertaResultado.textContent = "Clasificación: Peso normal";
        alertaResultado.classList.add('alert-success'); 
    }
    else if (imc >= 25 && imc < 30) {
        alertaResultado.textContent = "Clasificación: Sobrepeso";
        alertaResultado.classList.add('alert-warning');  }
    else {
        alertaResultado.textContent = "Clasificación: Obesidad";
        alertaResultado.classList.add('alert-danger'); 
    };
}); 
