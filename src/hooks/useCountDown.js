import { useEffect, useState } from 'react';

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;
function getTimeLeft(endDate) {
  const diff = Math.max(new Date(endDate).getTime() - Date.now(), 0);
  return {
    days: Math.floor(diff / DAY),
    hours: Math.floor((diff % DAY) / HOUR),
    minutes: Math.floor((diff % HOUR) / MINUTE),
    ExpiredDate: diff === 0,
  };
}
export default function useCountDown(endDate) {
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(endDate));
  useEffect(() => {
    const check = () => setTimeLeft(getTimeLeft(endDate));
    check();
    const id = setInterval(check, 30 * 1000);
    return () => clearInterval(id);
  }, [endDate]);
  return timeLeft;
}
