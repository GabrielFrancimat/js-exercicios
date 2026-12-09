function calcAverage(temperaturas) {
  for (let i = 0; i < temperaturas.length; i++) {
    soma += temperaturas[i];
    average = (soma / temperaturas.length).toFixed(1);
  }

  return average;
}

function countDays(temperaturas, limit) {
  for (let i = 0; i < limit; i++) {
    if (temperaturas[i] > 30) days30++;
  }

  return days30;
}

function highTemp(temperaturas, weekDays) {
  for (let i = 0; i < temperaturas.length; i++) {
    if (temperaturas[i] > highTempeture) {
      highTempeture = temperaturas[i];
      weekDay = weekDays[i];
    }
  }

  return { highTempeture, weekDay };
}

function lowerTemp(temperaturas, weekDays) {
  for (let i = 0; i < temperaturas.length; i++) {
    if (temperaturas[i] < lowerTempeture) {
      lowerTempeture = temperaturas[i];
      weekDay = weekDays[i];
    }
  }

  return { lowerTempeture, weekDay };
}
