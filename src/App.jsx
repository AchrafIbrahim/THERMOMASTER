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

  return (
    <main className="border border-neutral-black flex min-h-screen w-full flex-col items-center justify-start p-mobile md:p-ipad lg:p-desktop">
      <div className="border border-neutral-black flex w-full max-w-132 flex-col gap-9">
        <h1 className="text-title-xl text-neutral-black text-center">THERMOMASTER</h1>
        <div className="border border-neutral-black flex flex-row justify-center items-center w-fit h-fit gap-4">
          <InputField></InputField>
          <InputDropdown placeholder="From unit" value={fromUnit} onChange={setFromUnit}></InputDropdown>
          <InputDropdown placeholder="To unit" value={toUnit} onChange={setToUnit}></InputDropdown>
          <Button>Convert</Button>
        </div>
      </div>
    </main>
  );
}

export default App;
