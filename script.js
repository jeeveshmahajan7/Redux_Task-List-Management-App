import { createStore } from "redux";
import taskReducer from "./taskReducer";
import {
  addTask,
  removeTask,
  toggleTask,
  calculateTotalTasks,
} from "./actions";

const store = createStore(
  taskReducer,
  window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__(),
);

store.subscribe(() => {
  updateTasksList();
  console.log(store.getState());
});

const taskInput = document.querySelector("#taskInput");
const taskDescription = document.querySelector("#taskDescription");
const addTaskButton = document.querySelector("#addTaskButton");

const removeTaskId = document.querySelector("#removeTaskId");
const removeTaskButton = document.querySelector("#removeTaskButton");

const taskListOutput = document.querySelector("#taskListOutput");
const totalTasksOutput = document.querySelector("#totalTasks");

const addTaskHandler = () => {
  const taskInputValue = taskInput.value;
  const taskInputDescription = taskDescription.value;

  if (taskInput && taskDescription) {
    store.dispatch(
      addTask({ task: taskInputValue, description: taskInputDescription }),
    );
    store.dispatch(calculateTotalTasks());
  }
};

const removeTaskHandler = () => {
  const removeTaskIdInput = Number(removeTaskId.value);

  if (removeTaskIdInput) {
    store.dispatch(removeTask(removeTaskIdInput));
    store.dispatch(calculateTotalTasks());
  }
};

window.toggleHandler = (id) => {
  store.dispatch(toggleTask(id));
};

addTaskButton.addEventListener("click", addTaskHandler);
removeTaskButton.addEventListener("click", removeTaskHandler);
removeTaskButton.addEventListener("click", removeTaskHandler);

const updateTasksList = () => {
  const state = store.getState();

  taskListOutput.innerHTML = state.tasks
    .map((task) => {
      return `<li><input onClick="toggleHandler(${task.id})" 
      type="checkbox" ${task.completed ? "checked" : ""}/>
      ${task.id}. ${task.task}: ${task.description}</li>`;
    })
    .join("");

  totalTasksOutput.innerHTML = `Total Tasks: ${state.tasks.length}`;
};
