/*import { TaskForm } from "./components/TaskForm";
import { TaskItem } from "./components/TaskItem";
import { TaskList } from "./components/TaskList";
import { useTasks } from "./hooks/useTasks";*/
import { Button } from "./components/Button";
import { InputField } from "./components/InputField";
import { InputDropdown } from "./components/InputDropdown";
import { useState } from "react";

function App() {
  //const {
  /*tasks, addTask, toggleTask, deleteTask */
  //} = useTasks();
  const [fromUnit, setFromUnit] = useState(null);
  const [toUnit, setToUnit] = useState(null);

  //click convert
  const handleSubmit = (event) => {
    event.preventDefault();
  };

  return (
    <main className="flex min-h-dvh w-full flex-col items-center px-4 py-8 md:px-8 md:py-12 lg:px-12 lg:py-16">
      <div className="flex w-full max-w-5xl flex-col items-center gap-8">
        <h1 className="text-title-xl text-center text-neutral-black">THERMOMASTER</h1>
        <div className="w-full max-w-3xl">
          <form onSubmit={handleSubmit} className="grid w-full grid-cols-2 gap-3 md:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto] lg:items-center">
            <InputField type="number" placeholder="0.00" step="any" className="col-span-2 md:col-span-2 lg:col-span-1" />
            <InputDropdown placeholder="From unit" value={fromUnit} onChange={setFromUnit} />
            <InputDropdown placeholder="To unit" value={toUnit} onChange={setToUnit} />
            <Button type="submit" className="col-span-2 lg:col-span-1">
              Convert
            </Button>
          </form>
          <div className="mt-4 flex min-h-16 w-full items-center justify-center rounded-[10px] border border-dashed border-neutral-black-light-active px-4 py-3 text-center text-neutral-black-light-active">Result shows here</div>
        </div>
      </div>
      <footer className="mt-auto pt-12 text-center text-caption-small"> Designed by Ibrah Maula</footer>
    </main>
  );
}

export default App;
