const temperaturas = [28, 31, 25, 33, 30, 27, 36];
const weekDays = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];

let soma = 0;
let days30 = 0;
let average = 0;
let weekDay = weekDays[0];
let highTempeture = temperaturas[0];
let lowerTempeture = temperaturas[0];

media = calcAverage(temperaturas);
days30 = countDays(temperaturas, temperaturas.length);
highTempeture = highTemp(temperaturas);
lowerTempeture = lowerTemp(temperaturas);

// alert(`
//         Relatório da semana:
//         A média dessa semana foi ${average}Cº (graus Celcius).
//         Dias acima de 30Cº (graus Celcius): ${days30} dias.
//         Maior temperatura em graus Cº ${highTempeture}.
//     `);

console.log(`Relatório da semana:`);
console.log(`A média dessa semana foi ${average}Cº (graus Celcius).`);
console.log(`Dias acima de 30Cº (graus Celcius): ${days30} dias.`);
console.log(`Maior temperatura em graus Cº ${highTempeture} - No dia ${weekDay}.`);
console.log(`Menor temperatura em graus Cº ${lowerTempeture} - No dia ${weekDay}.`);

