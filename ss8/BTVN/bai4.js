const players = [
    "Messi - Forward",
    "Ronaldo - Forward",
    "Neymar - Forward",
    "De Bruyne - Midfielder",
    "Kante - Midfielder",
    "Van Dijk - Defender",
    "Alisson - Goalkeeper"
];

const filterPlayersByPosition = (position, players) => {
    return players.filter(player => {
        const playerPosition = player.split(" - ")[1];
        return playerPosition === position;
    });
};

const userInput = prompt("Nhập vị trí (Forward, Midfielder, Defender, Goalkeeper):");

const result = filterPlayersByPosition(userInput, players);
console.log(result);