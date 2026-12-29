var acum = ""; //declara uma variavel aqui que tem valor de string vazia
function pegavalor(x){ //aqui criamos uma funcao que nos permite pegar o valor dos botões
  //window.alert(x.value);
  if (x.value == "C") { //se o valor recebido for do botão C, então o resultado será declarado como 0
    document.getElementById('resultado').innerHTML = "0";
  }
  else //se não, o valor da string será o botão clicado + o próximo botão
    acum = acum + x.value; //acum=acumular o valor
  
  if (acum != "") //revela na tela os valores selecionados
    document.getElementById('resultado').innerHTML = acum;
    console.log(acum)
}
function apagar() 
{  
    acum = acum.substring(0, acum.length - 1); //a função substring permite apagar o ultimo numero da string
    document.getElementById('resultado').innerHTML = acum;
}       

function calcular(){ //nessa função nós convertemos a string para um valor numérico usando a função eval
  if(acum)
      {
        acum = eval(acum);
       document.getElementById('resultado').innerHTML = acum; 
      }
  else
      {
       document.getElementById('resultado').innerHTML = "0"
      }
  console.log(acum);
}
