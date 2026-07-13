function calcular(operacion){
const n1= parseFloat(document.getElementById('num1').value);  
const n2= parseFloat(document.getElementById('num2').value);
const inputResultado= document.getElementById('resultado');    

if(isNaN(n1)|| isNaN(n2)) {
alert("Por favor ,ingresar ambos numeros.");
return;
}
let res=0;

switch(operacion){
case  'sumar':
res=n1+n2;
break;

case  'restar':
res=n1-n2;
break;

case  'multiplicar':
res=n1*n2;
break;

case  'dividir':
if(n2===0){
alert("No se puede dividir entre cero.");
return;
}
res=n1/n2;
break;
}
inputResultado.value=res;
}