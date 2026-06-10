const temps = [12, 11, 15, 0, -10, -11, 2, 7];

const isUnder0 = temps.some(temp => temp < 0);

console.log(isUnder0);