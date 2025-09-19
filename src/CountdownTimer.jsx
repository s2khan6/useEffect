import { useEffect, useState } from "react";

function CountdownTimer() {
  const [time, setTime] = useState(10);
  const [isRunning, setIsRunning] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    let timerId;
    if (isRunning && time > 0) {
      timerId = setTimeout(() => setTime((prev) => prev - 1), 1000);
    }
    if (time === 0 && isRunning) {
      setIsRunning(false);
      setMessage("⏰ Время вышло!");
    }
    return () => clearTimeout(timerId);
  }, [isRunning, time]);

  const start = () => {
    setMessage("");
    setTime(10);
    setIsRunning(true);
  };

  const stop = () => setIsRunning(false);

  const reset = () => {
    setIsRunning(false);
    setTime(10);
    setMessage("");
  };

  return (
    <div style={{ textAlign: "center", marginTop: 40 }}>
      <h1>{time > 0 ? `Осталось: ${time} секунд` : "0"}</h1>
      {message && <h2 style={{ color: "red" }}>{message}</h2>}

      <button onClick={start}>▶ Старт</button>
      <button onClick={stop} style={{ marginLeft: 10 }}>⏸ Стоп</button>
      <button onClick={reset} style={{ marginLeft: 10 }}>🔄 Сброс</button>
    </div>
  );
}

export default CountdownTimer;
