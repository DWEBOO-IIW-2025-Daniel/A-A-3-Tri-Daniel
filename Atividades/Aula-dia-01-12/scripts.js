// 1
function exercicio1() {
  let conceitos = [];
  let somaFreq = 0;

  for (let i = 1; i <= 3; i++) {
    let conceito = prompt("Digite o conceito do " + i + "º trimestre:");
    conceitos.push(conceito.toUpperCase());

    let freq = Number(prompt("Digite a frequência do " + i + "º trimestre (0 a 100):"));
    somaFreq = somaFreq + freq;
  }

  let mediaFreq = somaFreq / 3;

  if (mediaFreq >= 75 && !conceitos.includes("D")) {
    alert("Aprovado!");
  } else {
    alert("Reprovado!");
  }
}

// 2
function exercicio2() {
  let frase = prompt("Insira uma frase:");
  let vogais = "aeiouáéíóúãõâêîôû";
  let listaVogais = "";
  let listaConsoantes = "";

  for (let i = 0; i < frase.length; i++) {
    let letra = frase[i];
    let min = letra.toLowerCase();

    if (vogais.includes(min)) {
      listaVogais += letra;
    } else if ((min >= "a" && min <= "z") || min === "ç") {
      listaConsoantes += letra;
    }
  }

  alert("Vogais: " + listaVogais + "\nConsoantes: " + listaConsoantes);
}

// 3
function exercicio3() {
  let num1 = Number(prompt("Primeiro número:"));
  let num2 = Number(prompt("Segundo número:"));

  let soma = num1 + num2;
  let produto = num1 * (num2 * num2);
  let quadradoPrimeiro = num1 * num1;
  let raiz = Math.sqrt((num1 * num1) + (num2 * num2));
  let seno = Math.sin(num1 - num2);

  alert(
    "a) Soma: " + soma + "\n" +
    "b) Produto do 1º pelo quadrado do 2º: " + produto + "\n" +
    "c) Quadrado do 1º: " + quadradoPrimeiro + "\n" +
    "d) Raiz da soma dos quadrados: " + raiz + "\n" +
    "e) Seno da diferença: " + seno
  );
}

// 4
function exercicio4() {
  let valor1 = Number(prompt("Valor 1:"));
  let operador = prompt("Operador (+, -, *, /):");
  let valor2 = Number(prompt("Valor 2:"));
  let resultado;

  switch (operador) {
  case "+":
    resultado = valor1 + valor2;
    break;
  case "-":
    resultado = valor1 - valor2;
    break;
  case "*":
    resultado = valor1 * valor2;
    break;
  case "/":
    if (valor2 !== 0) {
      resultado = valor1 / valor2;
    } else {
      resultado = "Divisão por zero";
    }
    break;
  default:
    resultado = "Operador inválido";
}
  alert(`${valor1} ${operador} ${valor2} = ${resultado}`);
}

// 5
function menuOpcoes() {
  let escolha = prompt(
    "Opções de pagamento:\n" +
    "a) À vista (10% de desconto)\n" +
    "b) 2x (sem juros)\n" +
    "c) 3x a 10x (3% de juros ao mês, compras acima de R$100)"
  );
  return escolha.toLowerCase();
}

function opcaoA(total) {
  let valorFinal = total * 0.9;
  alert("Total à vista: R$ " + valorFinal.toFixed(2));
}

function opcaoB(total) {
  let parcela = total / 2;
  alert("2x de R$ " + parcela.toFixed(2) + " (Total: R$ " + total.toFixed(2) + ")");
}

function opcaoC(total) {
  if (total <= 100) {
    alert("Opção válida apenas para compras acima de R$ 100,00.");
    return;
  }

  let parcelas = Number(prompt("Número de parcelas (3 a 10):"));
  if (parcelas < 3 || parcelas > 10) {
    alert("Número de parcelas inválido.");
    return;
  }

  let totalJuros = total * Math.pow(1 + 0.03, parcelas);
  let valorParcela = totalJuros / parcelas;
  alert(parcelas + "x de R$ " + valorParcela.toFixed(2) + " (Total: R$ " + totalJuros.toFixed(2) + ")");
}

function exercicio5() {
  let total = Number(prompt("Total gasto:"));
  let op = menuOpcoes();

  if (op === "a") {
    opcaoA(total);
  } else if (op === "b") {
    opcaoB(total);
  } else if (op === "c") {
    opcaoC(total);
  } else {
    alert("Opção inválida.");
  }
}

// 6
function exercicio6() {
  let salario = Number(prompt("Salário:"));
  let tempo = Number(prompt("Tempo de serviço (em anos):"));
  let bonus = 0;

  if (tempo >= 6) {
    bonus = salario * 0.20;
  } else {
    bonus = salario * 0.10;
  }

  alert("Bônus: R$ " + bonus.toFixed(2));
}

// 7
function exercicio7() {
  let n = Number(prompt("Digite um número:"));
  let pares = [];
  let impares = [];
  let m3 = [];
  let m4 = [];
  let m5 = [];

  for (let i = n; i <= n + 1000; i++) {
    if (i % 2 === 0) {
      pares.push(i);
    } else {
      impares.push(i);
    }

    if (i % 3 === 0) m3.push(i);
    if (i % 4 === 0) m4.push(i);
    if (i % 5 === 0) m5.push(i);
  }

  alert(
    "Pares: " + pares.join(", ") + "\n" +
    "Ímpares: " + impares.join(", ") + "\n" +
    "Múltiplos de 3: " + m3.join(", ") + "\n" +
    "Múltiplos de 4: " + m4.join(", ") + "\n" +
    "Múltiplos de 5: " + m5.join(", ")
  );
}

// 8
function exercicio8() {
  let n = Number(prompt("Digite um número maior que zero:"));
  if (n <= 0) {
    alert("Valor inválido.");
    return;
  }

  let op = prompt("Agrupar por: (pares / impares / multiplos5)").toLowerCase();
  let res = [];

  for (let i = 0; i <= n; i++) {
    if (op === "pares" && i % 2 === 0) {
      res.push(i);
    } else if (op === "impares" && i % 2 !== 0) {
      res.push(i);
    } else if (op === "multiplos5" && i % 5 === 0) {
      res.push(i);
    }
  }

  if (res.length > 0) {
    alert(res.join(", "));
  } else {
    alert("Para este grupo não foi possível apresentar valores.");
  }
}

// 9
function exercicio9() {
  let fibonaci = [1, 1];

  for (let i = 2; i < 30; i++) {
    let next = fibonaci[i - 1] + fibonaci[i - 2];
    fibonaci.push(next);
  }

  alert(fib.join(", "));
}

// 10
function exercicio10() {
  let n = Number(prompt("Digite um número maior que zero:"));
  if (n <= 0) {
    alert("Valor inválido.");
    return;
  }

  let op = prompt("Agrupar por: (pares / impares / multiplos6)").toLowerCase();
  let res = [];

  for (let i = 1; i <= n; i++) {
    if (op === "pares" && i % 2 === 0) {
      res.push(i);
    } else if (op === "impares" && i % 2 !== 0) {
      res.push(i);
    } else if (op === "multiplos6" && i % 6 === 0) {
      res.push(i);
    }
  }

  if (res.length > 0) {
    alert(res.join(", "));
  } else {
    alert("Para este grupo não foi possível apresentar valores.");
  }
}

// 11
function exercicio11() {
  let qtd = 0;

  for (let i = 1; i <= 50; i++) {
    let n = Number(prompt("Digite o " + i + "º número:"));
    if (n >= 30 && n <= 90) {
      qtd++;
    }
  }

  alert("Quantidade de números entre 30 e 90: " + qtd);
}

// 12
function exercicio12() {
  let horas = Number(prompt("Digite a quantidade de horas:"));
  let minutos = horas * 60;
  let segundos = horas * 3600;

  alert("Minutos: " + minutos + "\nSegundos: " + segundos);
}

// 13
function exercicio13() {
  let somaPar = 0;
  let somaImpar = 0;

  for (let i = 1; i <= 20; i++) {
    let n = Number(prompt(`Digite o número ${i}:`));
    if (n % 2 === 0) {
      somaPar += n;
    } else {
      somaImpar += n;
    }
  }

  alert("Soma dos pares: " + somaPar + "\nSoma dos ímpares: " + somaImpar);
}

// 14
function exercicio14() {
  let cotacao = Number(prompt("Cotação do dólar (R$):"));
  let dolares = Number(prompt("Quantidade de dólares (US$):"));
  let reais = cotacao * dolares;

  alert("Valor em reais: R$ " + reais.toFixed(2));
}

// 15
function exercicio15() {
  let termo = Number(prompt("Primeiro termo da progressão:"));
  let razao = Number(prompt("Razão:"));
  let pg = [];

  for (let i = 0; i < 30; i++) {
    pg.push(termo);
    termo = termo * razao;
  }

  alert(pg.join(", "));
}

// 16
function exercicio16() {
  let termo = Number(prompt("Primeiro termo da progressão:"));
  let razao = Number(prompt("Razão:"));
  let pa = [];

  for (let i = 0; i < 30; i++) {
    pa.push(termo);
    termo = termo + razao;
  }

  alert(pa.join(", "));
}

// 17
function exercicio17() {
  let a = Number(prompt("Valor de A:"));
  if (a == 0) {
    alert("Não é uma equação do segundo grau.");
    return
  }

  let b = Number(prompt("Valor de B:"));
  let c = Number(prompt("Valor de C:"));

  let delta = (b ** 2) - (4 * a * c);

  if (delta < 0) {
    alert("Não possui raízes reais.");
  } else if (delta === 0) {
    let x = -b / (2 * a);
    alert("Raiz única: " + x);
  } else {
    let x1 = (-b + Math.sqrt(delta)) / (2 * a);
    let x2 = (-b - Math.sqrt(delta)) / (2 * a);
    alert("Duas raízes reais: x1 = " + x1 + " e x2 = " + x2);
  }
}

// 18
function exercicio18() {
  let n = Number(prompt("Digite um número:"));
  if (n <= 0) {
    alert("Insira um número positivo.");
    return;
  }

  let res = [];
  for (let i = 1; n * i < 1000; i++) {
    res.push(n + " x " + i + " = " + (n * i));
  }

  alert(res.join("\n"));
}

// 19
function exercicio19() {
  const n = Number(prompt("Digite um número:"));
  const pares = [];
  let impares = [];

  for (let i = n; i <= n + 100; i++) {
    if (i % 2 === 0) {
      pares.push(i);
    } else {
      impares.push(i);
    }
  }

  alert("Pares: " + pares.join(", ") + "\nÍmpares: " + impares.join(", "));
}