btnVerificar.addEventListener('click', function () {
  const numero = parseInt(numeroInput.value);

  if (isNaN(numero)) {
    alert('Ingrese un número válido.');
    return;
  }

 
  if (numero % 2 === 0) {
    resultadoParImpar.textContent = `${numero} es un número PAR.`;
  } else {
    resultadoParImpar.textContent = `${numero} es un número IMPAR.`;
  }


  resultadoDiv.classList.remove('d-none');
});