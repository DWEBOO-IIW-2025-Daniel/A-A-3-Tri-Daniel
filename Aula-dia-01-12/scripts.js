// 1
function exercicio1() {
  const conceitos = [];
  let somaFreq = 0;
  for (let i = 1; i <= 3; i++) {
    conceitos.push(prompt(`Conceito ${i} trimestre:`).toUpperCase());
    somaFreq += Number(prompt(`Frequência ${i}º trimestre (0-100):`));
  }
  alert(somaFreq / 3 >= 75 && !conceitos.includes("D") ? "Aprovado!" : "Reprovado!");
}

// 2
function exercicio2() {
  const frase = prompt("Insira uma frase:");
  const vogais = "aeiouáéíóúãõâêîôû";
  let listaVogais = "", listaConsoantes = "";
  for (const letra of frase) {
    const min = letra.toLowerCase();
    if (vogais.includes(min)) listaVogais += letra;
    else if ((min >= "a" && min <= "z") || min === "ç") listaConsoantes += letra;
  }
  alert(`Vogais: ${listaVogais}\nConsoantes: ${listaConsoantes}`);
}

// 3
function exercicio3() {
  const num1 = Number(prompt("Primeiro número:"));
  const num2 = Number(prompt("Segundo número:"));
  alert(
    `a) Soma: ${num1 + num2}\n` +
    `b) Produto 1º pelo quadrado do 2º: ${num1 * (num2 ** 2)}\n` +
    `c) Quadrado do 1º: ${num1 ** 2}\n` +
    `d) Raiz da soma dos quadrados: ${Math.sqrt(num1 ** 2 + num2 ** 2)}\n` +
    `e) Seno da diferença: ${Math.sin(num1 - num2)}`
  );
}

// 4
function exercicio4() {
  const valor1 = Number(prompt("Valor 1:"));
  const operador = prompt("Operador (+, -, *, /):");
  const valor2 = Number(prompt("Valor 2:"));
  let resultado;
  if (operador === "+") resultado = valor1 + valor2;
  else if (operador === "-") resultado = valor1 - valor2;
  else if (operador === "*") resultado = valor1 * valor2;
  else if (operador === "/") resultado = valor2 !== 0 ? valor1 / valor2 : "Divisão por zero";
  else resultado = "Operador inválido";
  alert(`${valor1} ${operador} ${valor2} = ${resultado}`);
}

// 5
function menuOpcoes() {
  return prompt("Opções:\na) À vista (10% desc.)\nb) 2x (sem juros)\nc) 3x a 10x (3% juros/mês, acima de R$100)").toLowerCase();
}

function opcaoA(total) {
  alert(`Total à vista: R$ ${(total * 0.9).toFixed(2)}`);
}

function opcaoB(total) {
  alert(`2x de R$ ${(total / 2).toFixed(2)} (Total: R$ ${total.toFixed(2)})`);
}

function opcaoC(total) {
  if (total <= 100) return alert("Opção válida apenas para compras acima de R$ 100,00.");
  const parcelas = Number(prompt("Número de parcelas (3 a 10):"));
  if (parcelas < 3 || parcelas > 10) return alert("Parcelas inválidas.");
  const totalJuros = total * ((1 + 0.03) ** parcelas);
  alert(`${parcelas}x de R$ ${(totalJuros / parcelas).toFixed(2)} (Total: R$ ${totalJuros.toFixed(2)})`);
}

function exercicio5() {
  const total = Number(prompt("Total gasto:"));
  const op = menuOpcoes();
  if (op === "a") opcaoA(total);
  else if (op === "b") opcaoB(total);
  else if (op === "c") opcaoC(total);
  else alert("Opção inválida.");
}

// 6
function exercicio6() {
  const salario = Number(prompt("Salário:"));
  const tempo = Number(prompt("Tempo de serviço (anos):"));
  const bonus = tempo >= 6 ? salario * 0.2 : salario * 0.1;
  alert(`Bônus: R$ ${bonus.toFixed(2)}`);
}

// 7
function exercicio7() {
  const n = Number(prompt("Número:"));
  const pares = [], impares = [], m3 = [], m4 = [], m5 = [];
  for (let i = n; i <= n + 1000; i++) {
    if (i % 2 === 0) pares.push(i);
    else impares.push(i);
    if (i % 3 === 0) m3.push(i);
    if (i % 4 === 0) m4.push(i);
    if (i % 5 === 0) m5.push(i);
  }
  alert(`Pares: ${pares}\nÍmpares: ${impares}\nMúltiplos 3: ${m3}\nMúltiplos 4: ${m4}\nMúltiplos 5: ${m5}`);
}

// 8
function exercicio8() {
  const n = Number(prompt("Número maior que zero:"));
  if (n <= 0) return alert("Valor inválido.");
  const op = prompt("Agrupar por: (pares / impares / multiplos5)").toLowerCase();
  const res = [];
  for (let i = 0; i <= n; i++) {
    if (op === "pares" && i % 2 === 0) res.push(i);
    else if (op === "impares" && i % 2 !== 0) res.push(i);
    else if (op === "multiplos5" && i % 5 === 0) res.push(i);
  }
  alert(res.length ? res.join(", ") : "Para este grupo não foi possível apresentar valores.");
}

// 9
function exercicio9() {
  const fib = [1, 1];
  for (let i = 2; i < 30; i++) {
    fib.push(fib[i - 1] + fib[i - 2]);
  }
  alert(fib.join(", "));
}

// 10
function exercicio10() {
  const n = Number(prompt("Número maior que zero:"));
  if (n <= 0) return alert("Valor inválido.");
  const op = prompt("Agrupar por: (pares / impares / multiplos6)").toLowerCase();
  const res = [];
  for (let i = 1; i <= n; i++) {
    if (op === "pares" && i % 2 === 0) res.push(i);
    else if (op === "impares" && i % 2 !== 0) res.push(i);
    else if (op === "multiplos6" && i % 6 === 0) res.push(i);
  }
  alert(res.length ? res.join(", ") : "Para este grupo não foi possível apresentar valores.");
}

// 11
function exercicio11() {
  let qtd = 0;
  for (let i = 1; i <= 50; i++) {
    const n = Number(prompt(`Número ${i}:`));
    if (n >= 30 && n <= 90) qtd++;
  }
  alert(`Entre 30 e 90: ${qtd}`);
}

// 12
function exercicio12() {
  const horas = Number(prompt("Horas:"));
  alert(`Minutos: ${horas * 60}\nSegundos: ${horas * 3600}`);
}

// 13
function exercicio13() {
  let somaPar = 0, somaImpar = 0;
  for (let i = 1; i <= 20; i++) {
    const n = Number(prompt(`Número ${i}:`));
    if (n % 2 === 0) somaPar += n;
    else somaImpar += n;
  }
  alert(`Soma pares: ${somaPar}\nSoma ímpares: ${somaImpar}`);
}

// 14
function exercicio14() {
  const cotacao = Number(prompt("Cotação do dólar (R$):"));
  const dolares = Number(prompt("Quantidade de dólares (US$):"));
  alert(`Valor em reais: R$ ${(cotacao * dolares).toFixed(2)}`);
}

// 15
function exercicio15() {
  let termo = Number(prompt("Primeiro termo (PG):"));
  const razao = Number(prompt("Razão:"));
  const pg = [];
  for (let i = 0; i < 30; i++) {
    pg.push(termo);
    termo *= razao;
  }
  alert(pg.join(", "));
}

// 16
function exercicio16() {
  let termo = Number(prompt("Primeiro termo (PA):"));
  const razao = Number(prompt("Razão:"));
  const pa = [];
  for (let i = 0; i < 30; i++) {
    pa.push(termo);
    termo += razao;
  }
  alert(pa.join(", "));
}

// 17
function exercicio17() {
  const a = Number(prompt("Valor de A:"));
  if (a === 0) return alert("Não é equação do segundo grau.");
  const b = Number(prompt("Valor de B:"));
  const c = Number(prompt("Valor de C:"));
  const delta = (b ** 2) - (4 * a * c);
  if (delta < 0) return alert("Não possui raízes reais.");
  if (delta === 0) return alert(`Raiz única: ${-b / (2 * a)}`);
  const x1 = (-b + Math.sqrt(delta)) / (2 * a);
  const x2 = (-b - Math.sqrt(delta)) / (2 * a);
  alert(`Duas raízes reais: x1 = ${x1}, x2 = ${x2}`);
}

// 18
function exercicio18() {
  const n = Number(prompt("Número:"));
  if (n <= 0) return alert("Insira um número positivo.");
  const res = [];
  for (let i = 1; n * i < 1000; i++) {
    res.push(`${n} x ${i} = ${n * i}`);
  }
  alert(res.join("\n"));
}

// 19
function exercicio19() {
  const n = Number(prompt("Número:"));
  const pares = [], impares = [];
  for (let i = n; i <= n + 100; i++) {
    if (i % 2 === 0) pares.push(i);
    else impares.push(i);
  }
  alert(`Pares: ${pares}\nÍmpares: ${impares}`);
}