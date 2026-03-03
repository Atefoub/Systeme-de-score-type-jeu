var actions = [
    { type: "win", points: 10 },
    { type: "bonus", points: 5 },
    { type: "penalty", points: 3 },
    { type: "win", points: 20 },
    { type: "penalty", points: 2 }
];
function calculateScore(actions) {
    var score = 0;
    for (var _i = 0, actions_1 = actions; _i < actions_1.length; _i++) {
        var action = actions_1[_i];
        switch (action.type) {
            case "win":
                score += action.points;
                break;
            case "bonus":
                score += action.points;
                break;
            case "penalty":
                score -= action.points;
                break;
        }
        if (score < 0)
            score = 0;
    }
    return score;
}
console.log(calculateScore(actions));
