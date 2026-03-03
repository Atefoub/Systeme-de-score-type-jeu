{
  const actions = [
    { type: "win", points: 10 },
    { type: "bonus", points: 5 },
    { type: "penalty", points: 3 },
    { type: "win", points: 20 },
    { type: "penalty", points: 2 }
  ];

  function calculateScore(actions: { type: string; points: number }[]): number {
    let score = 0;

    for (const action of actions) {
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

      if (score < 0) score = 0;
    }

    return score;
  }

  console.log(calculateScore(actions));
}