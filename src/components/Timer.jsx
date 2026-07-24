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
    const dest = new Date("aug 1, 2026 20:00:00 UTC +5:30").getTime();

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const diff = dest - now;

      // Stop the timer if we reach zero
      if (diff <= 0) {
        clearInterval(timer);
        return;
      }

      // Calculate time units
      let days = Math.floor(diff / (1000 * 60 * 60 * 24));
      let hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      let minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      let seconds = Math.floor((diff % (1000 * 60)) / 1000);

      // Pad with leading zeros and update the state
      setTimeLeft({
        days: days < 10 ? `0${days}` : days,
        hours: hours < 10 ? `0${hours}` : hours,
        minutes: minutes < 10 ? `0${minutes}` : minutes,
        seconds: seconds < 10 ? `0${seconds}` : seconds,
      });
    }, 1000);

    // Cleanup function: stops the interval when the component unmounts
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-fit flex items-center justify-center h-fit p-30 md:w-30">

      <div className="flex items-start justify-center w-full gap-1 md:gap-4">
        
        {/* Days */}
        <div className="rounded-xl bg-black/40 border border-white/10 backdrop-blur-md py-4 min-w-20 md:min-w-24 flex items-center justify-center flex-col gap-1 px-3 shadow-lg">
          <h3 className="font-semibold text-2xl md:text-4xl text-white text-center">
            {timeLeft.days}
          </h3>
          <p className="text-xs md:text-sm uppercase font-normal text-cyan-400 mt-1 text-center w-full tracking-wider">
            Days
          </p>
        </div>

        {/* Hours */}
        <div className="rounded-xl bg-black/40 border border-white/10 backdrop-blur-md py-4 min-w-20 md:min-w-24 flex items-center justify-center flex-col gap-1 px-3 shadow-lg">
          <h3 className="font-semibold text-2xl md:text-4xl text-white text-center">
            {timeLeft.hours}
          </h3>
          <p className="text-xs md:text-sm uppercase font-normal text-cyan-400 mt-1 text-center w-full tracking-wider">
            Hours
          </p>
        </div>

        {/* Minutes */}
        <div className="rounded-xl bg-black/40 border border-white/10 backdrop-blur-md py-4 min-w-20 md:min-w-24 flex items-center justify-center flex-col gap-1 px-3 shadow-lg">
          <h3 className="font-semibold text-2xl md:text-4xl text-white text-center">
            {timeLeft.minutes}
          </h3>
          <p className="text-xs md:text-sm uppercase font-normal text-cyan-400 mt-1 text-center w-full tracking-wider">
            Mins
          </p>
        </div>

        {/* Seconds */}
        <div className="rounded-xl bg-black/40 border border-white/10 backdrop-blur-md py-4 min-w-20 md:min-w-24 flex items-center justify-center flex-col gap-1 px-3 shadow-lg">
          <h3 className="font-semibold text-2xl md:text-4xl text-white text-center">
            {timeLeft.seconds}
          </h3>
          <p className="text-xs md:text-sm uppercase font-normal text-cyan-400 mt-1 text-center w-full tracking-wider">
            Secs
          </p>
        </div>

      </div>
    </div>
  );
}