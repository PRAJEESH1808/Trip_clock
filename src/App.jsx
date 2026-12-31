import { useEffect, useState } from "react";
import "./App.css";

// Mysore trip date: January 14, 2027, 12:00 AM IST
const TARGET_DATE = new Date("2027-01-14T00:00:00+05:30");

// Calculate remaining countdown
function getCountdown() {
  const difference = Math.max(
    0,
    TARGET_DATE.getTime() - Date.now()
  );

  const totalSeconds = Math.floor(difference / 1000);

  return {
    months: Math.floor(totalSeconds / (30 * 24 * 60 * 60)),

    days: Math.floor(
      (totalSeconds % (30 * 24 * 60 * 60)) / 86400
    ),

    hours: Math.floor((totalSeconds % 86400) / 3600),

    minutes: Math.floor((totalSeconds % 3600) / 60),

    seconds: totalSeconds % 60,

    finished: difference === 0,
  };
}

function App() {
  const [timeLeft, setTimeLeft] = useState(getCountdown);

  useEffect(() => {
    // Load your 2-second ticking audio
    const audio = new Audio(
  `${import.meta.env.BASE_URL}doomsday_trim.mp3`
);

    // Repeat the complete 2-second recording
    audio.loop = true;

    // Load audio before playback
    audio.preload = "auto";

    // Set volume
    audio.volume = 0.85;

    let stopped = false;

    // Start continuous ticking audio
    const startAudio = () => {
      if (stopped || Date.now() >= TARGET_DATE.getTime()) {
        return;
      }

      if (audio.paused) {
        audio.play().catch(() => {
          // Browser may block autoplay.
          // First tap anywhere can enable playback.
        });
      }
    };

    // Attempt automatic playback
    const AUDIO_DELAY = 120;

const audioTimeout = setTimeout(() => {
  startAudio();
}, AUDIO_DELAY);

    // Start sound on first interaction if autoplay is blocked
    document.addEventListener("pointerdown", startAudio);
    document.addEventListener("keydown", startAudio);

    // Update countdown independently
    let lastSecond = Math.floor(Date.now() / 1000);

    const interval = setInterval(() => {
      const currentSecond = Math.floor(Date.now() / 1000);

      if (currentSecond !== lastSecond) {
        lastSecond = currentSecond;

        const updatedCountdown = getCountdown();

        setTimeLeft(updatedCountdown);

        // Stop audio when trip date arrives
        if (updatedCountdown.finished) {
          stopped = true;

          audio.pause();
          audio.currentTime = 0;
        }
      }
    }, 100);

    // Cleanup when component unmounts
    return () => {
      stopped = true;

      clearInterval(interval);

      document.removeEventListener("pointerdown", startAudio);
      document.removeEventListener("keydown", startAudio);

      audio.pause();
      audio.currentTime = 0;
    };
  }, []);

  // Format countdown numbers
  const formatNumber = (number) =>
    String(number).padStart(2, "0");

  const countdownUnits = [
    { label: "MONTHS", value: timeLeft.months },
    { label: "DAYS", value: timeLeft.days },
    { label: "HOURS", value: timeLeft.hours },
    { label: "MINUTES", value: timeLeft.minutes },
    { label: "SECONDS", value: timeLeft.seconds },
  ];

  return (
    <main className="countdown-container">
      <div className="dark-overlay"></div>

      <section className="countdown-content">
        <h1 className="countdown-title">
          MYSORE TRIP LOADING...
        </h1>

        <div
          className="countdown-timer"
          role="timer"
          aria-label="Mysore trip countdown"
        >
          {countdownUnits.map((unit, index) => (
            <div className="timer-group" key={unit.label}>
              <div className="timer-unit">
                <span className="timer-number">
                  {formatNumber(unit.value)}
                </span>

                <span className="timer-label">
                  {unit.label}
                </span>
              </div>

              {index < countdownUnits.length - 1 && (
                <span className="timer-colon">:</span>
              )}
            </div>
          ))}
        </div>

        <p className="countdown-date">
          JANUARY 14, 2027
        </p>

        {timeLeft.finished && (
          <p className="trip-arrived">
            THE MYSORE TRIP HAS ARRIVED!
          </p>
        )}
      </section>
    </main>
  );
}

export default App;