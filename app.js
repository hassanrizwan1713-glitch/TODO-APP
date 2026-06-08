const input = document.querySelector(".input-area input");
const addBtn = document.querySelector(".input-area button");
const todoList = document.querySelector(".todo-List");
const deleteAllBtn = document.querySelector(".delete-btn button");


function addTask() {
    const task = input.value.trim();
    if (task === "") return;

    // remove empty message if exists
    const emptyMessage = document.querySelector(".empty-message");
    if (emptyMessage) emptyMessage.remove();

    const li = document.createElement("li");

    // task text
    const p = document.createElement("p");
    p.textContent = task;

    // icons container
    const iconsParent = document.createElement("span");
    iconsParent.className = "iconsParent";

    iconsParent.innerHTML = `
        <span>
            <i class="fa-solid fa-pen-to-square edit"></i>
        </span>
        <span>
            <i class="fa-solid fa-trash delete"></i>
        </span>
    `;

    li.appendChild(p);
    li.appendChild(iconsParent);

    todoList.appendChild(li);

    input.value = "";

    showEmptyMessage();
}


function showEmptyMessage() {
    const hasTasks = todoList.querySelectorAll("li").length > 0;
    let msg = document.querySelector(".empty-message");

    if (!hasTasks && !msg) {
        msg = document.createElement("p");
        msg.className = "empty-message";
        msg.textContent = "No tasks yet";
        todoList.appendChild(msg);
    }

    if (hasTasks && msg) {
        msg.remove();
    }
}

addBtn.addEventListener("click", addTask);

input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        addTask();
    }
});

todoList.addEventListener("click", (e) => {

    const li = e.target.closest("li");
    if (!li) return;

    if (e.target.classList.contains("delete")) {
        li.remove();
        showEmptyMessage();
    }

    if (e.target.classList.contains("edit")) {

        const p = li.querySelector("p");

        if (li.querySelector("input")) return;

        const input = document.createElement("input");
        input.type = "text";
        input.value = p.textContent;

        li.replaceChild(input, p);
        input.focus();

        const saveEdit = () => {
            const value = input.value.trim();

            const newP = document.createElement("p");
            newP.textContent = value || "Untitled Task";

            li.replaceChild(newP, input);
        };

        input.addEventListener("keydown", (ev) => {
            if (ev.key === "Enter") {
                saveEdit();
            }
        });

        input.addEventListener("blur", saveEdit);
    }
});

deleteAllBtn.addEventListener("click", () => {
    todoList.innerHTML = "";
    showEmptyMessage();
});

// initial state
showEmptyMessage();