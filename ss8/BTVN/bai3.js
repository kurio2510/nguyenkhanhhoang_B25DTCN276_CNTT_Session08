const playerNames = [
    "Messi",
    "Ronaldo",
    "Neymar",
    "De Bruyne",
    "Kante",
    "Van Dijk",
    "Alisson"
];

const getUpperNames = (playerNames) => {
    return playerNames.map(name => name.toUpperCase());
};

const result = getUpperNames(playerNames);
console.log(result);