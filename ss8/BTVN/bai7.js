// Tên - Vị trí - Bàn thắng - Kiến tạo - Số trận
const players = [
  "Messi - Forward - 25 - 15 - 34",
  "Ronaldo - Forward - 30 - 10 - 38",
  "Neymar - Forward - 18 - 20 - 32",
  "De Bruyne - Midfielder - 8 - 25 - 35",
  "Kante - Midfielder - 2 - 5 - 36",
  "Van Dijk - Defender - 5 - 3 - 33",
  "Alisson - Goalkeeper - 0 - 1 - 37"
];

const reportByPosition = (players, minGoals) => {
  const grouped = players
    .map(p => {
      const [name, position, goals, assists, matches] = p.split(" - ");
      return {
        name,
        position,
        goals: Number(goals),
        assists: Number(assists),
        matches: Number(matches)
      };
    })
    .filter(p => p.goals >= minGoals)
    .reduce((acc, p) => {
      if (!acc[p.position]) {
        acc[p.position] = {
          count: 0,
          totalGoals: 0,
          totalAssists: 0,
          totalMatches: 0
        };
      }

      acc[p.position].count++;
      acc[p.position].totalGoals += p.goals;
      acc[p.position].totalAssists += p.assists;
      acc[p.position].totalMatches += p.matches;

      return acc;
    }, {});

  let teamTotalGoals = 0;

  Object.entries(grouped).forEach(([position, data]) => {
    const totalPerformance = data.totalGoals + data.totalAssists;
    const avgPerMatch = (totalPerformance / data.totalMatches).toFixed(2);

    teamTotalGoals += data.totalGoals;

    console.log(`Vị trí: ${position}`);
    console.log(`Số cầu thủ: ${data.count}`);
    console.log(`Tổng bàn thắng: ${data.totalGoals}`);
    console.log(`Tổng kiến tạo: ${data.totalAssists}`);
    console.log(`Tổng số trận: ${data.totalMatches}`);
    console.log(`Trung bình hiệu suất mỗi trận: ${avgPerMatch}`);
    console.log("-------------------------");
  });

  console.log(`Tổng bàn thắng toàn đội: ${teamTotalGoals}`);
};

reportByPosition(players, 5);