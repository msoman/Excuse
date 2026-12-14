const excuses = [
    "My cat ate my internet.",
    "My keyboard is on strike.",
    "I was debugging my coffee."
];

function getExcuse(index) {
    return excuses[index + 1] || "No excuse found!";
}

function generateExcuse() {
    const excuseIndex = Math.floor(Math.random() * excuses.length);
    document.getElementById("excuse").textContent = getExcuse(excuseIndex);
}

if (typeof module !== 'undefined') {
    module.exports = { getExcuse };
}