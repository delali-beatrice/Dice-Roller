const diceEmojis = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];
//index:            0     1     2     3     4     5

function rollDice() {
    const dice1roll = Math.ceil(Math.random() * 6);
    const dice2roll = Math.ceil(Math.random() * 6);

    const dice1emoji = diceEmojis[dice1roll - 1];
    document.getElementById("dice1").textContent = dice1emoji;

    const dice2emoji = diceEmojis[dice2roll - 1];
    document.getElementById("dice2").textContent = dice2emoji;

    if (dice1roll > dice2roll) {
        document.getElementById("result").textContent = "Player 1 wins!🎉🎊";
    } else if (dice1roll < dice2roll) {
        document.getElementById("result").textContent = "Player 2 wins!🎉🎊";
    } else {
        document.getElementById("result").textContent = "That was a draw!🔥🤝";
    }

    document.getElementById("score1").textContent = ` ${dice1roll}`;
    document.getElementById("score2").textContent = `${dice2roll}`;
}