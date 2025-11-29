function verificador() {
    let res = document.getElementById('resultado');
    let number = document.getElementById('numero');
    

    let numbe = Number(number.value);
    res.innerHTML = ''
   
   
        let numero = 11;

        let resto = numero % 2; // % é o operador "resto da divisão"
        console.log("resto da divisão de", numero, "por 2 é:", resto);


        if (number.value.length == '' || number.value == '0') {
            window.alert('Digite um numero')
            return

        } else  {
            res.textContent = (numbe % 2 === 0) ? numbe + " é par" : numbe + " é ímpar";
        }
    };

let butao = document.getElementById('btn');
butao.addEventListener("click", verificador);