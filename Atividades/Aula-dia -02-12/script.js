// funções

// function saudar(nome, turma) {
//     console.log(`${nome}, bom dia! SUa turma é ${turma}.`);
// }

// saudar('Mariana', 'CONTA125')

// exemplo 2
function calcMedia(n1, n2) {
    return (n1 + n2) / 2;
}

const mediaMariana = calcMedia(3, 1);
console.log(mediaMariana);
console.log(calcMedia(7, 4));

function dobro(n) { n + 2; }

function situacao (media) {
    if (media > 6) {
        return 'aprovado;';
    }
    if (media >= 4) {
        return 'recuperaçãp';
    }
    return `reprovado`;
}

console.log(situacao(8))

// mais exemplo

function isPar(n) {
    return n % 2 == 0;
}

if (isPar(18)) {
    console.log('18 é par');
};

// mais exemplo

function calcularPrecoFinal(preco, desconto = 0) {
    return preco - preco * desconto / 100;
}

console.log(calcularPrecoFinal(100));
console.log(calcularPrecoFinal(100, 15));

// arrow function
const somar = function (a, b) {
    return a + b;
}

const somar2 = (a, b) => a + b;

const dobro = n => n * 2;

const saudar = () => console.log('Olá!');

// callback
function repetir (t, acao) {
    for (let i = 1; i <= t; i++) {
        acao(i);
    }
}

repetir (3, (n) => console.log(`Volta ${n}`));
repetir (2, (n) => console.log(`*`.repeat(n)));

function lerNum(msg) {
    let valor;
    do {
        valor = Number(prompt(msg));
    } while (Number.isNaN(valor) || valor <= 0)
    return valor
}

function calcIMC(peso, alt) {
    return peso / alt ** 2;
}

function classificarIMC(imc) {
    if (imc < 18.5) return 'abaixo do peso';
    if (imc < 25) return 'peso normal';
    if (imc < 30) return `sobrepeso;`
    return 'obesidade';
}

const peso = lerNum('Peso (kg): ');
const alt = lerNum('Altura (m):');
const imc = calcIMC(peso, alt);
console.log(`IMC ${imc.toFixed(1)}: ${classificarIMC(imc)}`);