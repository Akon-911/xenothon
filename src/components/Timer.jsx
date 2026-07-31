// For the timer element

import { useState, useEffect } from "react";

export default function CountdownTimer() {
  // 1. Set up state to hold our time values
  const [timeLeft, setTimeLeft] = useState({
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00",
  });

  // 2. Run the timer logic inside useEffect
  useEffect(() => {
    const dest = new Date("aug 1, 2026 19:00:00 UTC +5:30").getTime();

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const diff = dest - now;

      // Stop the timer if we reach zero
      if (diff <= 0) {
        clearInterval(timer);
        return;
      }

      // Calculate time units
      let hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      let minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      let seconds = Math.floor((diff % (1000 * 60)) / 1000);

      // Pad with leading zeros and update the state
      setTimeLeft({
        hours: hours < 10 ? `0${hours}` : hours,
        minutes: minutes < 10 ? `0${minutes}` : minutes,
        seconds: seconds < 10 ? `0${seconds}` : seconds,
      });
    }, 1000);

    // Cleanup function: stops the interval when the component unmounts
    return () => clearInterval(timer);
  }, []);

  if (timeLeft.hours !== 0 && timeLeft.minutes !== 0) return (
      <p className="text-sm md:text-lg font-bold bg-linear-to-br from-purple-300 via-indigo-500 to-purple-800 drop-shadow-sm drop-shadow-purple-900 bg-clip-text text-transparent"
      >
        Time Left: {timeLeft.hours} : {timeLeft.minutes} : {timeLeft.seconds}
      </p>
  );

  return (      
    <p className="text-sm md:text-lg font-bold  drop-shadow-purple-900 text-red-600"
    >
      Invasion has begun.
    </p>
  );
}