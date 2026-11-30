function dateToTimestamp(date) {
  return Date.parse(date);
}

function getTime(date) {
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');
  return `${hours}:${minutes}:${seconds}`;
}

function getDayName(date) {
  const days = [
    'Sunday',
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
  ];
  return days[new Date(date).getUTCDay()];
}

function getNextFriday(date) {
  const result = new Date(date.getTime());
  const day = result.getUTCDay();
  const diff = (5 - day + 7) % 7 || 7;
  result.setUTCDate(result.getUTCDate() + diff);
  return result;
}

function getCountDaysInMonth(month, year) {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

function getCountDaysOnPeriod(dateStart, dateEnd) {
  const msPerDay = 24 * 60 * 60 * 1000;
  const start = Date.parse(dateStart);
  const end = Date.parse(dateEnd);
  return Math.round((end - start) / msPerDay) + 1;
}

function isDateInPeriod(date, period) {
  const target = Date.parse(date);
  return target >= Date.parse(period.start) && target <= Date.parse(period.end);
}

function formatDate(date) {
  const d = new Date(date);
  const month = d.getUTCMonth() + 1;
  const day = d.getUTCDate();
  const year = d.getUTCFullYear();
  let hours = d.getUTCHours();
  const minutes = String(d.getUTCMinutes()).padStart(2, '0');
  const seconds = String(d.getUTCSeconds()).padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours %= 12;
  if (hours === 0) {
    hours = 12;
  }
  return `${month}/${day}/${year}, ${hours}:${minutes}:${seconds} ${ampm}`;
}

function getCountWeekendsInMonth(month, year) {
  const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();
  let weekends = 0;
  for (let day = 1; day <= daysInMonth; day += 1) {
    const dayOfWeek = new Date(Date.UTC(year, month - 1, day)).getUTCDay();
    if (dayOfWeek === 0 || dayOfWeek === 6) {
      weekends += 1;
    }
  }
  return weekends;
}

function getWeekNumberByDate(date) {
  const target = new Date(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())
  );
  const dayNum = target.getUTCDay() || 7;
  target.setUTCDate(target.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(target.getUTCFullYear(), 0, 1));
  return Math.ceil(((target - yearStart) / 86400000 + 1) / 7);
}

function getNextFridayThe13th(date) {
  let year = date.getFullYear();
  let month = date.getMonth();
  if (date.getDate() >= 13) {
    month += 1;
  }
  let candidate = new Date(year, month, 13);
  while (candidate.getDay() !== 5) {
    month += 1;
    if (month > 11) {
      month = 0;
      year += 1;
    }
    candidate = new Date(year, month, 13);
  }
  return candidate;
}

function getQuarter(date) {
  return Math.floor(date.getMonth() / 3) + 1;
}

function getWorkSchedule(period, countWorkDays, countOffDays) {
  const parseDate = (str) => {
    const [day, month, year] = str.split('-').map(Number);
    return new Date(Date.UTC(year, month - 1, day));
  };
  const formatStr = (d) => {
    const day = String(d.getUTCDate()).padStart(2, '0');
    const month = String(d.getUTCMonth() + 1).padStart(2, '0');
    const year = d.getUTCFullYear();
    return `${day}-${month}-${year}`;
  };

  const current = parseDate(period.start);
  const end = parseDate(period.end);
  const schedule = [];
  const cycleLength = countWorkDays + countOffDays;
  let dayIndex = 0;

  while (current <= end) {
    if (dayIndex % cycleLength < countWorkDays) {
      schedule.push(formatStr(current));
    }
    current.setUTCDate(current.getUTCDate() + 1);
    dayIndex += 1;
  }

  return schedule;
}

function isLeapYear(date) {
  const year = date.getFullYear();
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

module.exports = {
  dateToTimestamp,
  getTime,
  getDayName,
  getNextFriday,
  getCountDaysInMonth,
  getCountDaysOnPeriod,
  isDateInPeriod,
  formatDate,
  getCountWeekendsInMonth,
  getWeekNumberByDate,
  getNextFridayThe13th,
  getQuarter,
  getWorkSchedule,
  isLeapYear,
};
