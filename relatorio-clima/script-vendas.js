const tempetures = [28, 31, 25, 33, 30, 27, 36];
const weekDays = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];

let { highTemperature, weekDay1} = highTemp(tempetures, weekDays);
let { lowerTemperature, weekDay2} = lowerTemp(tempetures, weekDays);
average = calcAverage(tempetures);
days30 = countDays(tempetures, tempetures.length);

// alert(`
//         Relatório da semana:
//         A média dessa semana foi ${average}Cº (graus Celcius).
//         Dias acima de 30Cº (graus Celcius): ${days30} dias.
//         Maior temperatura em graus Cº ${highTempeture}.
//     `);

console.log(`Relatório da semana:`);
console.log(`A média dessa semana foi ${average}Cº (graus Celcius).`);
console.log(`Dias acima de 30Cº (graus Celcius): ${days30} dias.`);
console.log(`Maior temperatura em graus Cº ${highTemperature} - No dia ${weekDay1}.`);
console.log(`Menor temperatura em graus Cº ${lowerTemperature} - No dia ${weekDay2}.`);
