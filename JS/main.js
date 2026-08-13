/*
![1] add tasks to the page and the local storage
* we need our tasks to be stored in an array , so it's an array of objects(tasks)
* every task is an object of 3 keys , [id - title - status]
* then add them to tasks div [page] 
* then add them to local storage 
* when we add new task in the array , we remove all tasks from tasks div then get them again from local storage and put them in tasks div again
* every task is an element with class (task) , in the element we add a child of it to be the Delete button 
![2] remove task from the page and from local storage using delete 
* the deleted task should be removed from local storage using its id 
* remove the element with the same id as span  then update tasks array then push it again in local storage
![3] toggle the status of the task (done and !done=> remove done)

*/

let input = document.querySelector(".input");
let addButton = document.querySelector(".add");
let tasksDiv = document.querySelector(".tasks");

let tasksArray = [];
window.onload = input.focus();

//get tasks from local storage to put in tasks array then from tasks array to the page
//! important note you have to check first if there is an item in local storage called "task" , because if it doesnt have this item , you will have a problem => you can remove the if condition from the function to see the problem
getTasksFromLocalStorageTo(tasksArray);

//* [1] adding tasks using click
addButton.addEventListener("click", function () {
  if (input.value != "") {
    addTaskToArray(input.value);
    addTaskToTasksDivFrom(tasksArray);
    addTaskToLocalStorageFrom(tasksArray);
    input.value = "";
    input.focus();
  }
});
//* [2] adding tasks using Enter key
document.addEventListener("keyup", function (e) {
  if (e.key === "Enter") {
    if (input.value != "") {
      addTaskToArray(input.value);
      addTaskToTasksDivFrom(tasksArray);
      addTaskToLocalStorageFrom(tasksArray);
      input.value = "";
      input.focus();
    }
  }
});

// remove tasks from tasks and change status => we will use the event on the main div(tasksdiv) so that we can add events on delete button and task which we cant add the event on them now because they are in local scope
tasksDiv.addEventListener("click", function (e) {
  // click on Delete
  if (e.target.classList.contains("del")) {
    e.target.parentElement.remove();
    deleteTaskFromLocalStorage(e.target.parentElement);
    if (tasksArray.length == 0) {
      tasksDiv.innerHTML = "";
    }
  }
  // click on Delete All
  if (e.target.classList.contains("delete-all")) {
    localStorage.removeItem("task");
    tasksArray.length = 0;
    tasksDiv.innerHTML = "";
  }
  // click on task
  if (e.target.classList.contains("task")) {
    // toggle task status [between completed and not completed]
    toggleStatus(e.target);
    addTaskToLocalStorageFrom(tasksArray);
  }
});

//add task to array function
function addTaskToArray(taskTitle) {
  const task = {
    id: Date.now(),
    title: taskTitle,
    completed: false,
  };
  tasksArray.push(task);
  // console.log(tasksArray);
}
//add task to tasks div from the array function
function addTaskToTasksDivFrom(tasksArray) {
  tasksDiv.innerHTML = "";
  tasksArray.forEach((task) => {
    let taskDiv = document.createElement("div");
    taskDiv.className = "task";
    // taskDiv.classList.add("task")
    taskDiv.setAttribute("data-id", task.id);
    taskDiv.appendChild(document.createTextNode(task.title));
    let deleteButton = document.createElement("span");
    deleteButton.className = "del";
    deleteButton.appendChild(document.createTextNode("Delete"));
    taskDiv.appendChild(deleteButton);
    tasksDiv.appendChild(taskDiv);
  });
  // Delete All Button
  let deleteAllButton = document.createElement("div");
  deleteAllButton.appendChild(document.createTextNode("Delete All"));
  deleteAllButton.className = "delete-all";
  if (tasksArray.length > 0) {
    tasksDiv.appendChild(deleteAllButton);
  } else {
    deleteAllButton.remove();
  }
}

// Add tasks to local storage function
function addTaskToLocalStorageFrom(tasksArray) {
  localStorage.setItem("task", JSON.stringify(tasksArray));
}

// Get tasks from local storage to the tasks array
function getTasksFromLocalStorageTo(tasksArray) {
  if (localStorage.getItem("task")) {
    JSON.parse(localStorage.getItem("task")).forEach((task) =>
      tasksArray.push(task),
    );
    addTaskToTasksDivFrom(tasksArray);
  }
}

// Delete task from local storage after clicking on delete button
function deleteTaskFromLocalStorage(task) {
  //delete from tasks array
  tasksArray = tasksArray.filter((el) => el.id != task.dataset.id);
  // update local storage
  addTaskToLocalStorageFrom(tasksArray);
}

// Toggle status of task function
function toggleStatus(task) {
  // console.log(task);
  // console.log(tasksArray);
  // check the function with previewing the status before and after in lines 106 and 113
  // tasksArray.forEach(el => console.log(el))
  tasksArray.forEach((el) => {
    if (el.id == task.dataset.id) {
      // if (el.completed) {}
      el.completed === false ? (el.completed = true) : (el.completed = false);

      // change task appearance depending on its status [add done class or remove it]
      if (el.completed) {
        task.className = "task done";
      } else {
        task.className = "task";
      }
    }
  });
  // tasksArray.forEach(el => console.log(el))
}
