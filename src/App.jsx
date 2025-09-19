import { useEffect, useState } from "react";
import CountdownTimer from "./CountdownTimer";
import './App.css';


function Timer() {
  const [time, setTime] = useState(10);      // начинаем с 10
  const [isRunning, setIsRunning] = useState(false);
  const [message, setMessage] = useState(""); // для "Время вышло"

  useEffect(() => {
    let id;

   if (isRunning && time > 0) {
      id = setTimeout(() => {
        setTime((prev) => prev - 1);
      }, 1000);
    }
    if (time === 0 && isRunning) {
      setIsRunning(false);      // останавливаем
      setMessage("Время вышло!"); // выводим сообщение
    }

    return () => clearInterval(id);
  }, [isRunning, time]);

  const start = () => {
    setMessage("");  // очищаем сообщение
    setIsRunning(true);
  };

  const stop = () => setIsRunning(false);

  const reset = () => {
    setIsRunning(false);
    setTime(10);     // сбрасываем в 10
    setMessage("");  // убираем сообщение
  };

  return (
    <div style={{ textAlign: "center", marginTop: 20 }}>
      <h1>Осталось: {time} секунд</h1>
      {message && <h2 style={{ color: "red" }}>{message}</h2>}

      <button onClick={start}>Старт</button>
      <button onClick={stop} style={{ marginLeft: 10 }}>
        Стоп
      </button>
      <button onClick={reset} style={{ marginLeft: 10 }}>
        Сброс
      </button>
    </div>
  );
}




function App() {
  // const [task, setTask] = useState('');
  // const [todos, setTodos] = useState(() => {
  //   const saved = localStorage.getItem('todos');
  //   return saved ? JSON.parse(saved) : []
  // });

  // useEffect(() => {
  //   localStorage.setItem('todos', JSON.stringify(todos))
  // }, [todos])

  // const addTask = () =>{
  //   if (task.trim() === '') return;
  //   setTodos([...todos, task]);
  //   setTask('');
  // }






  return (
    <>
      {/* <div style={{padding: 20, maxWidth: 400}}>
        <h1>Todo List</h1>
        <input 
        type="text" 
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Новая задача"
        />
        <button onClick={addTask}>Add</button>

          <ul>
          {todos.map((todo, index) => (
            <li key={index}>{todo}</li>           
          ))}
        </ul>
      </div> */}


    {/* <Timer /> */}
<CountdownTimer />

    </>
  )
}

export default App; 

