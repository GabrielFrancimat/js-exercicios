function calcAverage(temperaturas) {
  let soma = 0;
  for (let i = 0; i < temperaturas.length; i++) {
    soma += temperaturas[i];
  }

  return (soma / temperaturas.length).toFixed(2);
}

function countDays(temperaturas, limit) {
  let days30 = 0;
  for (let i = 0; i < limit; i++) {
    if (temperaturas[i] > 30) days30++;
  }

  return days30;
}

function highTemp(temperaturas, weekDays) {
  let highTemperature = temperaturas[0];
  let weekDay1 = weekDays[0];

  for (let i = 0; i < temperaturas.length; i++) {
    if (temperaturas[i] > highTemperature) {
      highTemperature = temperaturas[i];
      weekDay1 = weekDays[i];
    }
  }

  return { highTemperature, weekDay1 };
}

function lowerTemp(temperaturas, weekDays) {
  let lowerTemperature = temperaturas[0];
  let weekDay2 = weekDays[0];

  for (let i = 0; i < temperaturas.length; i++) {
    if (temperaturas[i] < lowerTemperature) {
      lowerTemperature = temperaturas[i];
      weekDay2 = weekDays[i];
    }
  }

  return { lowerTemperature, weekDay2 };
}
