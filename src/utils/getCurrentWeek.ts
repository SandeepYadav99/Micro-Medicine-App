export const getCurrentWeek = (): { day: string; date: number; fullDate: Date }[] => {
  const today = new Date();
  const week: { day: string; date: number; fullDate: Date }[] = [];

  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  // Generate next 7 days starting from today
  for (let i = 0; i < 7; i++) {
    const date = new Date();
    date.setDate(today.getDate() + i); // move forward from today
    week.push({
      day: daysOfWeek[date.getDay()],
      date: date.getDate(),
      fullDate: date, // keep full date for comparisons if needed
    });
  }

  return week;
};
