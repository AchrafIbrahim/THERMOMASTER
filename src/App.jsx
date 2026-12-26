/*import { TaskForm } from "./components/TaskForm";
import { TaskItem } from "./components/TaskItem";
import { TaskList } from "./components/TaskList";
import { useTasks } from "./hooks/useTasks";*/
import { InputDropdown } from "./components/InputDropdown";

function App() {
  //const {
  /*tasks, addTask, toggleTask, deleteTask */
  //} = useTasks();
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-start p-mobile md:p-ipad lg:p-desktop">
      <div className="flex w-full max-w-132 flex-col gap-9">
        <h1 className="text-title-xl text-neutral-black text-center">THERMOMASTER</h1>
        <InputDropdown></InputDropdown>
      </div>
    </main>
  );
}

export default App;
