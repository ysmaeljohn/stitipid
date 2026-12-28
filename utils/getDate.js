import dayjs from 'dayjs';

export function getLocalDateString(date = dayjs()) {
  return dayjs(date).format('YYYY-MM-DD');
}