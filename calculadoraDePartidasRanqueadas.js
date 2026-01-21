/*Instruções para entrega
 # 2️⃣ Calculadora de partidas Rankeadas
**O Que deve ser utilizado**

- Variáveis
- Operadores
- Laços de repetição
- Estruturas de decisões
- Funções

## Objetivo:

Crie uma função que recebe como parâmetro a quantidade de vitórias e derrotas de um jogador,
depois disso retorne o resultado para uma variável, o saldo de Rankeadas deve ser feito através do calculo (vitórias - derrotas)*/



function matchRankCalculator(wins, losses) {
    let match = wins - losses;
    let rank = "";
    
    if (match <=10) {
        rank = "Ferro";

    } else if (match >= 11 && match <=20){
        rank = "Bronze";

    } else if (match >= 21 && match <=50){
        rank = "Prata";

    } else if (match >= 51 && match <=80){
        rank = "Ouro";

    } else if (match >= 81 && match <=90){
        rank = "Diamante";

    } else if (match >= 91 && match <=100){
        rank = "Lendário";

    } else { 
        rank = "Imortal";
    }

    return "O Herói tem de saldo de "+ match + " está no nível de "+ rank + "."
}

/*Se vitórias for menor do que 10 = Ferro
Se vitórias for entre 11 e 20 = Bronze
Se vitórias for entre 21 e 50 = Prata
Se vitórias for entre 51 e 80 = Ouro
Se vitórias for entre 81 e 90 = Diamante
Se vitórias for entre 91 e 100= Lendário
Se vitórias for maior ou igual a 101 = Imortal

## Saída

Ao final deve se exibir uma mensagem:
"O Herói tem de saldo de **{saldoVitorias}** está no nível de **{nivel}**"
 */
let results = matchRankCalculator(112, 7);
console.log (results);