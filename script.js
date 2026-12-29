const taskInput = document.getElementById("new-task1");
const addButton = document.getElementById("add-task");
const taskList = document.getElementById("task-list");
let tasks = JSON.parse(localStorage.getItem("myTasks")) || [];
function saveTasks() {
    localStorage.setItem("myTasks", JSON.stringify(tasks));
}
// Display tasks
function displayTasks() {
    taskList.innerHTML = "";
    tasks.forEach(function(task, index) {
        const li = document.createElement("li");
        const label = document.createElement("label");
        const checkbox = document.createElement("input");
        const span = document.createElement("span");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        span.textContent = task.text;
        label.append(checkbox, span);
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-task";
        li.append(label, deleteButton);
        taskList.appendChild(li);
        checkbox.addEventListener("change", function() {
            tasks[index].completed = checkbox.checked;
            saveTasks();
            updateDashboard();
        });
        deleteButton.addEventListener("click", function() {
            tasks.splice(index, 1);
            saveTasks();
            displayTasks();
        });
    });
    updateDashboard();
}
// Add task
addButton.addEventListener("click", function() {
    const taskText = taskInput.value.trim();
    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }
    tasks.push({
        text: taskText,
        completed: false
    });
    saveTasks();
    taskInput.value = "";
    displayTasks();
});
// Add task using Enter
taskInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        addButton.click();
    }
});
// ================= DASHBOARD =================
const total = document.querySelector(".card1 p");
const complete = document.querySelector(".card2 p");
const pending = document.querySelector(".card3 p");
function updateDashboard() {
    const completed = tasks.filter(task => task.completed).length;
    total.textContent = tasks.length;
    complete.textContent = completed;
    pending.textContent = tasks.length - completed;
}
// ================= MY NOTES =================
const titleInput = document.getElementById("new-task3");
const notesInput = document.getElementById("new-task4");
const saveButton = document.querySelector("#notes button");
let savedNotes = JSON.parse(localStorage.getItem("myNotes")) || [];
const notesContainer = document.createElement("div");
notesContainer.id = "saved-notes";
document.getElementById("notes").appendChild(notesContainer);
// Display notes
function displayNotes() {
    notesContainer.innerHTML = "";
    savedNotes.forEach(function(note, index) {
        const card = document.createElement("div");
        card.className = "saved-note";
        const heading = document.createElement("h3");
        heading.textContent = note.title;
        const paragraph = document.createElement("p");
        paragraph.textContent = note.content;
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", function() {
            savedNotes.splice(index, 1);
            localStorage.setItem(
                "myNotes",
                JSON.stringify(savedNotes)
            );
            displayNotes();
        });
        card.append(heading, paragraph, deleteButton);
        notesContainer.appendChild(card);
    });
}
// Save notes
saveButton.addEventListener("click", function() {
    const title = titleInput.value.trim();
    const content = notesInput.value.trim();
    if (title === "" || content === "") {
        alert("Please enter title and notes!");
        return;
    }
    savedNotes.push({
        title: title,
        content: content
    });
    localStorage.setItem(
        "myNotes",
        JSON.stringify(savedNotes)
    );
    titleInput.value = "";
    notesInput.value = "";
    displayNotes();
});
// ================= MY TIMETABLE =================
const subject = document.getElementById("subject");
const day = document.getElementById("day");
const start = document.getElementById("start-time");
const end = document.getElementById("end-time");
const addTime = document.getElementById("add-time");
const timeList = document.getElementById("time-list");
// Load timetable
let timetable = JSON.parse(localStorage.getItem("myTimetable")) || [];
function saveTimetable() {
    localStorage.setItem(
        "myTimetable",
        JSON.stringify(timetable)
    );
}
// Display timetable
function displayTimetable() {
    timeList.innerHTML = "";
    timetable.forEach(function(item, index) {
        const row = document.createElement("tr");
        [item.subject, item.day, item.start, item.end].forEach(function(value) {
            const td = document.createElement("td");
            td.textContent = value;
            row.appendChild(td);
        });
        const td = document.createElement("td");
        const button = document.createElement("button");
        button.textContent = "Delete";
        button.className = "delete-time";
        button.addEventListener("click", function() {
            timetable.splice(index, 1);
            saveTimetable();
            displayTimetable();
        });
        td.appendChild(button);
        row.appendChild(td);
        timeList.appendChild(row);
    });
}
// Add timetable
addTime.addEventListener("click", function() {
    const subjectName = subject.value.trim();
    if (!subjectName || !day.value || !start.value || !end.value) {
        alert("Please fill all details!");
        return;
    }
    if (end.value <= start.value) {
        alert("End time must be after start time!");
        return;
    }
    timetable.push({
        subject: subjectName,
        day: day.value,
        start: start.value,
        end: end.value
    });
    saveTimetable();
    displayTimetable();
    subject.value = "";
    day.value = "";
    start.value = "";
    end.value = "";
});
// ================= INITIAL DISPLAY =================
displayTasks();
displayNotes();
displayTimetable();
