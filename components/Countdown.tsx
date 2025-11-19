'use client';

import { useEffect, useState } from 'react';

interface CountdownProps {
  endDate?: string;
}

const formatCountdown = (value: number): string => {
  return value.toString().padStart(2, '0');
};

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export function Countdown({ endDate }: CountdownProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      const endTime = new Date(now);
      endTime.setDate(endTime.getDate() + 1);
      endTime.setHours(24, 0, 0, 0);
      
      const difference = +endTime - +now;
      
      if (difference > 0) {
        setTimeLeft({
          days: 1,
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
      <TimeUnit value={timeLeft.days} label="DAYS" />
      <span className="text-2xl font-bold text-white sm:text-3xl md:text-4xl">:</span>
      <TimeUnit value={timeLeft.hours} label="HRS" />
      <span className="text-2xl font-bold text-white sm:text-3xl md:text-4xl">:</span>
      <TimeUnit value={timeLeft.minutes} label="MINS" />
      <span className="text-2xl font-bold text-white sm:text-3xl md:text-4xl">:</span>
      <TimeUnit value={timeLeft.seconds} label="SECS" />
    </div>
  );
}

function TimeUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="text-3xl font-bold text-white sm:text-4xl md:text-5xl">
        {formatCountdown(value)}
      </div>
      <div className="text-[10px] font-medium uppercase tracking-wider text-white sm:text-xs md:text-sm">
        {label}
      </div>
    </div>
  );
}