function matchRankCalculator(wins, losses) {
    let match = wins - losses;
    let rank = "";
    
    switch (true) { 
        case match <=10:
        rank = "Ferro";
        break;

        case match >= 11 && match <=20:
        rank = "Bronze";
        break;

        case match >= 21 && match <=50:
        rank = "Prata";
        break;

        case match >= 51 && match <=80:
        rank = "Ouro";
        break;

        case match >= 81 && match <=90:
        rank = "Diamante";
        break;

        case match >= 91 && match <=100:
        rank = "Lendário";
        break;

        default:
        rank = "Imortal";
    }

    return "O Herói tem de saldo de "+ match + " está no nível de "+ rank + "."
}

let results = matchRankCalculator(100, 26);
console.log (results);