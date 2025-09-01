

document.getElementById('somar').addEventListener('click', function() {
    let numero1 = parseFloat(document.getElementById('numero1').value);
    let numero2 = parseFloat(document.getElementById('numero2').value);

    if (isNaN(numero1) || isNaN(numero2)) {
        document.getElementById('resultado').innerText = 'Digite os dois números!';
        return;
    }
    let soma = numero1 + numero2;

    document.getElementById('resultado').innerText = 'Resultado: ' + soma;
    
});