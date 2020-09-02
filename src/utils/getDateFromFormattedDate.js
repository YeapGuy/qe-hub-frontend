const getDateFromFormattedDate = (dateTime) => {
  const [date, time] = dateTime.split(" ");
  const [day, month, year] = date.split('/');
  return new Date(month + "/" + day + "/" + year + " " + time);
};

export default getDateFromFormattedDate;