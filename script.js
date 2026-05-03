const todoColumn = document.querySelector("#to-do");
const progrssColumn = document.querySelector("#in-progress");
const doneColumn = document.querySelector("#done");

const allColumns = document.querySelectorAll(".task-column");
let taskData = {};

// count of task in each collection
const countToDoTask = todoColumn.children[1].children;
const countInProgressTask = progrssColumn.children[1].children;
const countDoneTask = doneColumn.children[1].children;

function createTaskFromLocalStorage(tasks, taskType) {
    tasks.forEach(task => {
        // create a div with class single task which is parent for task 
        const taskDiv = document.createElement("div");
        taskDiv.classList.add("single-task");
        taskDiv.setAttribute("draggable", "true");

        // create a div with with class task-title
        const taskTitle = document.createElement("div");
        taskTitle.classList.add("task-title");
        taskTitle.textContent = task.title;

        // create a div with with class task-desc
        const taskDesciption = document.createElement("div");
        taskDesciption.classList.add("task-desc");
        taskDesciption.textContent = task.description;

        // create a button
        const btn = document.createElement("button");
        btn.setAttribute("id", "delete-btn")
        btn.textContent = "Delete";

        // when delete button is create, add event listener to it so that when later it is
        // clicked, we can listen to that event
        btn.addEventListener("click", (event) => {
            // we already have the parent of delete button being clicked: taskDiv
            // we get the parent of taskDiv and then remove taskDiv node from it's parent
            const parentNode = taskDiv.parentNode;
            parentNode.removeChild(taskDiv);
            // we don't know from which column task was removed so update the count for
            // all three columns
            todoColumn.children[0].children[1].textContent = `Count: ${countToDoTask.length}`;
            progrssColumn.children[0].children[1].textContent = `Count: ${countInProgressTask.length}`;
            doneColumn.children[0].children[1].textContent = `Count: ${countDoneTask.length}`;

            const todoTasks = document.querySelector("#to-do-task");
            const inProgressTasks = document.querySelector("#in-progress-task");
            const completedTasks = document.querySelector("#done-task");
            const taskObject = { todo: [], inProgress: [], done: [] };
            createTaskObject(todoTasks, taskObject, "todo");
            createTaskObject(inProgressTasks, taskObject, "inProgress");
            createTaskObject(completedTasks, taskObject, "done");
            localStorage.setItem("tasks", JSON.stringify(taskObject));
        })

        // append them as child to taskDiv
        taskDiv.appendChild(taskTitle);
        taskDiv.appendChild(taskDesciption);
        taskDiv.appendChild(btn);

        // every existing task in the board is listening to drag event so that we can
        // keep track of dragged item and add it to another column when dragged item is dropped
        taskDiv.addEventListener("drag", (event) => {
            draggedElement = taskDiv;
        })

        switch (taskType) {
            case "todo":
                const toDoSection = document.querySelector("#to-do > .all-task");
                toDoSection.appendChild(taskDiv);
                todoColumn.children[0].children[1].textContent = `Count: ${countToDoTask.length}`;
                break;
            case "inProgress":
                const progrssSection = document.querySelector("#in-progress > .all-task");
                progrssSection.appendChild(taskDiv);
                progrssColumn.children[0].children[1].textContent = `Count: ${countInProgressTask.length}`;
                break;
            case "done":
                const doneSection = document.querySelector("#done > .all-task");
                doneSection.appendChild(taskDiv);
                doneColumn.children[0].children[1].textContent = `Count: ${countDoneTask.length}`;
        }
    })
}

// as soon as application loads, get all tasks from local storage and render UI
function getAllTasksFromLocalStorage() {
    const tasks = JSON.parse(localStorage.getItem("tasks"));
    console.log(tasks);
    for (const key in tasks) {
        createTaskFromLocalStorage(tasks[key], key);
    }
}

getAllTasksFromLocalStorage();
// when app is loaded
// const todoItems = JSON.parse(localStorage.getItem("todo"));
// createTaskFromLocalStorage(todoItems, "todo");

// elements which is being dragged
let draggedElement = null;

console.log(todoColumn, progrssColumn, doneColumn);

// selecting all single tasks to add event listener on them
// so that when any one of them are dragged, we can listen to that

const allTasks = document.querySelectorAll(".single-task");
allTasks.forEach((task) => {
    task.addEventListener("drag", (event) => {
        draggedElement = task;
    })
})


// drag enter event listener would be added on all the three columns so that
// as soon as a dragged element enters the column, we can change the DOM of column

/*
todoColumn.addEventListener("dragenter", (event) => {
    todoColumn.classList.add("hover-over");
})

todoColumn.addEventListener("dragleave", (event) => {
    todoColumn.classList.remove("hover-over");
})

progrssColumn.addEventListener("dragenter", (event) => {
    progrssColumn.classList.add("hover-over");
})

progrssColumn.addEventListener("dragleave", (event) => {
    progrssColumn.classList.remove("hover-over");
})

doneColumn.addEventListener("dragenter", (event) => {
    doneColumn.classList.add("hover-over");
})

doneColumn.addEventListener("dragleave", (event) => {
    doneColumn.classList.remove("hover-over");
})
*/
// Instead of selecting all three column using common class name, will use their 
// unique reference so that we can know in which column task was added and can update the
// count
/*
const allColumns = document.querySelectorAll(".task-column");
allColumns.forEach((column) => addDragEventsOnColumns(column));
*/

addDragEventsOnColumns(todoColumn);
addDragEventsOnColumns(progrssColumn);
addDragEventsOnColumns(doneColumn);

function addDragEventsOnColumns(column) {
    // to add style when dragged element enter the target element
    column.addEventListener("dragenter", (event) => {
        column.classList.add("hover-over");
    })

    // to remove style when dragged element leaves the target element
    column.addEventListener("dragleave", (event) => {
        column.classList.remove("hover-over");
    })

    // by default browser does not allow to drag and put one element on another
    // so we need to disable the default behaviour of browser on drag-over event
    column.addEventListener("dragover", (event) => {
        event.preventDefault();
    })

    // when the dragged element is dropped over the target
    // add the dragged element and remove the style which was applied on 
    // dragenter event
    column.addEventListener("drop", (event) => {
        column.children[1].appendChild(draggedElement);
        column.classList.remove("hover-over");
        todoColumn.children[0].children[1].textContent = `Count: ${countToDoTask.length}`;
        progrssColumn.children[0].children[1].textContent = `Count: ${countInProgressTask.length}`;
        doneColumn.children[0].children[1].textContent = `Count: ${countDoneTask.length}`;

        // update local storage
        // currently I dont know from which column task was dragged and where it was dropped, so I will clear
        // the local storage and push all the existing task in each column in local storage
        const todoTasks = document.querySelector("#to-do-task");
        const inProgressTasks = document.querySelector("#in-progress-task");
        const completedTasks = document.querySelector("#done-task");
        const taskObject = { todo: [], inProgress: [], done: [] };
        createTaskObject(todoTasks, taskObject, "todo");
        createTaskObject(inProgressTasks, taskObject, "inProgress");
        createTaskObject(completedTasks, taskObject, "done");
        localStorage.setItem("tasks", JSON.stringify(taskObject));
    })
}


// open modal
const modalButton = document.querySelector("#toggleModal");
const modalDialog = document.querySelector("#modelContainer");
const modalBackground = document.querySelector(".background");

// by default, modal-container's display is none so when toggle button is clicked
// we are adding active class which will make the display flex
modalButton.addEventListener("click", () => {
    modalDialog.classList.add("active");
})

// when clicked anywhere on background, modal should close
modalBackground.addEventListener("click", () => {
    modalDialog.classList.remove("active");
})

const addTaskButton = document.querySelector("#add-task");
const taskNameInput = document.querySelector("#task-name");
const taskDescInput = document.querySelector("#task-description");

addTaskButton.addEventListener("click", (event) => {
    modalDialog.classList.remove("active");

    const taskDiv = createTask();

    // all newly created task will go to to-do list by default so selecting the all-task div inside to-do
    const toDoSection = document.querySelector("#to-do > .all-task");
    toDoSection.appendChild(taskDiv);

    // when new task is added update it's count
    todoColumn.children[0].children[1].textContent = `Count: ${countToDoTask.length}`;

    // update local storage with new task
    const tasksFromLocal = JSON.parse(localStorage.getItem("tasks")) || { todo: [], inProgress: [], done: [] };
    //create task object
    const task = {
        title: taskNameInput.value,
        description: taskDescInput.value
    }
    tasksFromLocal.todo.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasksFromLocal));

    // clear input fields
    taskNameInput.value = '';
    taskDescInput.value = '';
})


function createTask() {
    // create a div with class single task which is parent for task 
    const taskDiv = document.createElement("div");
    taskDiv.classList.add("single-task");
    taskDiv.setAttribute("draggable", "true");

    // create a div with with class task-title
    const taskTitle = document.createElement("div");
    taskTitle.classList.add("task-title");
    taskTitle.textContent = taskNameInput.value;

    // create a div with with class task-desc
    const taskDesciption = document.createElement("div");
    taskDesciption.classList.add("task-desc");
    taskDesciption.textContent = taskDescInput.value;

    // create a button
    const btn = document.createElement("button");
    btn.setAttribute("id", "delete-btn")
    btn.textContent = "Delete";

    // when delete button is create, add event listener to it so that when later it is
    // clicked, we can listen to that event
    btn.addEventListener("click", (event) => {
        console.log("gello");
        // we already have the parent of delete button being clicked: taskDiv
        // we get the parent of taskDiv and then remove taskDiv node from it's parent
        const parentNode = taskDiv.parentNode;
        parentNode.removeChild(taskDiv);
        // we don't know from which column task was removed so update the count for
        // all three columns
        todoColumn.children[0].children[1].textContent = `Count: ${countToDoTask.length}`;
        progrssColumn.children[0].children[1].textContent = `Count: ${countInProgressTask.length}`;
        doneColumn.children[0].children[1].textContent = `Count: ${countDoneTask.length}`;

        console.log("hrjh");
        // update local storage as well
        const todoTasks = document.querySelector("#to-do-task");
        const inProgressTasks = document.querySelector("#in-progress-task");
        const completedTasks = document.querySelector("#done-task");
        const taskObject = { todo: [], inProgress: [], done: [] };
        createTaskObject(todoTasks, taskObject, "todo");
        createTaskObject(inProgressTasks, taskObject, "inProgress");
        createTaskObject(completedTasks, taskObject, "done");
        localStorage.setItem("tasks", JSON.stringify(taskObject));
    })

    // append them as child to taskDiv
    taskDiv.appendChild(taskTitle);
    taskDiv.appendChild(taskDesciption);
    taskDiv.appendChild(btn);

    // every existing task in the board is listening to drag event so that we can
    // keep track of dragged item and add it to another column when dragged item is dropped
    taskDiv.addEventListener("drag", (event) => {
        draggedElement = taskDiv;
    })

    return taskDiv;
}

function createTaskObject(tasks, taskObject, taskType) {
    const taskArray = Array.from(tasks.children);
    taskArray.forEach(task => {
        const taskTitle = task.children[0].textContent;
        const taskDescription = task.children[1].textContent;
        const singleTask = {
            title: taskTitle,
            description: taskDescription
        };
        taskObject[taskType]?.push(singleTask);
    })
}