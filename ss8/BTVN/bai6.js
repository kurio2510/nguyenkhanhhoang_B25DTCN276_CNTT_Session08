// Tên - Vị trí - Bàn thắng - Kiến tạo
const players = [ 
  "Messi - Forward - 25 - 15",
  "Ronaldo - Forward - 30 - 10",
  "Neymar - Forward - 18 - 20",
  "De Bruyne - Midfielder - 8 - 25",
  "Kante - Midfielder - 2 - 5",
  "Van Dijk - Defender - 5 - 3",
  "Alisson - Goalkeeper - 0 - 1"
];
const reportTopPerformers = (minPerformance, players) => {
  const performances = players.map(player => {
      const [name, , goals, assists] = player.split(" - ");
      const total = Number(goals) + Number(assists);
      return { name, total };
    }).filter(player => player.total >= minPerformance);

  performances
    .map(player => `${player.name}: ${player.total}`)
    .forEach(report => console.log(report));

  const totalPerformance = performances.reduce((sum, player) => sum + player.total, 0);
  console.log(`Tổng hiệu suất: ${totalPerformance}`);
  return totalPerformance;
};

reportTopPerformers(30, players);
reportTopPerformers(20, players);
reportTopPerformers(50, players);