const addNote = document.querySelector("#add-note");
const formContainer = document.querySelector(".form-container");
const closeForm = document.querySelector(".closeForm");

const form = document.querySelector("#noteForm");
const stack = document.querySelector(".stack");

const upBtn = document.querySelector("#upBtn");
const downBtn = document.querySelector("#downBtn");

const imageInput = document.querySelector("#image");
const fullNameInput = document.querySelector("#fullName");
const homeTownInput = document.querySelector("#homeTown");
const purposeInput = document.querySelector("#purpose");

const defaultImage =
    "https://placehold.co/100x100?text=User";


// GET TASKS

function getTasks() {

    return JSON.parse(
        localStorage.getItem("tasks")
    ) || [];

}


// OPEN FORM

addNote.addEventListener("click", function () {

    formContainer.style.display = "block";

});


// CLOSE FORM

closeForm.addEventListener("click", function () {

    formContainer.style.display = "none";

});


// SUBMIT FORM

form.addEventListener("submit", function (event) {

    event.preventDefault();

    const imageUrl = imageInput.value.trim();

    const fullName = fullNameInput.value.trim();

    const homeTown = homeTownInput.value.trim();

    const purpose = purposeInput.value.trim();

    const category = form.querySelector(
        "input[name='category']:checked"
    );

    if (!fullName || !homeTown || !purpose || !category) {

        alert("Please fill all required fields.");

        return;

    }


    const task = {

        imageUrl: imageUrl || defaultImage,

        fullName: fullName,

        homeTown: homeTown,

        purpose: purpose,

        category: category.value

    };


    let tasks = getTasks();

    tasks.push(task);

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );


    form.reset();

    formContainer.style.display = "none";

    showCards();

});


// CREATE INFO ROW

function createInfo(label, value) {

    const div = document.createElement("div");

    div.classList.add("info");

    const left = document.createElement("span");

    const right = document.createElement("span");

    left.textContent = label;

    right.textContent = value;

    div.append(left, right);

    return div;

}


// SHOW CARDS

function showCards() {

    stack.innerHTML = "";

    const tasks = getTasks();


    if (tasks.length === 0) {

        stack.innerHTML =
            `<p class="empty-message">
                Click + to create your first note
            </p>`;

        return;

    }


    tasks.forEach(function (task) {

        const card = document.createElement("div");

        card.classList.add("card");


        // IMAGE

        const avatar = document.createElement("img");

        avatar.src = task.imageUrl || defaultImage;

        avatar.classList.add("avatar");

        avatar.onerror = function () {

            avatar.onerror = null;

            avatar.src = defaultImage;

        };

        card.appendChild(avatar);


        // NAME

        const name = document.createElement("h2");

        name.textContent = task.fullName;

        card.appendChild(name);


        // DETAILS

        card.appendChild(
            createInfo("Home Town", task.homeTown)
        );

        card.appendChild(
            createInfo("Purpose", task.purpose)
        );


        // CATEGORY

        const category = document.createElement("p");

        category.classList.add("category-text");

        category.textContent =
            task.category || task.selected;

        card.appendChild(category);


        // BUTTONS

        const buttons = document.createElement("div");

        buttons.classList.add("buttons");

        const call = document.createElement("button");

        call.classList.add("call");

        call.textContent = "☎ Call";

        const message = document.createElement("button");

        message.classList.add("msg");

        message.textContent = "Message";

        buttons.append(call, message);

        card.appendChild(buttons);


        // ADD CARD

        stack.appendChild(card);

    });

    updateStack();

}


// UPDATE CARD STACK

function updateStack() {

    const cards = stack.querySelectorAll(".card");

    cards.forEach(function (card, index) {

        if (index < 3) {

            card.style.display = "block";

            card.style.zIndex = 3 - index;

            card.style.transform =
                `translateY(${index * 12}px) scale(${1 - index * 0.04})`;

            card.style.opacity = 1 - index * 0.15;

        } else {

            card.style.display = "none";

        }

    });

}


// UP BUTTON

upBtn.addEventListener("click", function () {

    if (stack.children.length > 0) {

        stack.prepend(stack.lastElementChild);

        updateStack();

    }

});


// DOWN BUTTON

downBtn.addEventListener("click", function () {

    if (stack.children.length > 0) {

        stack.appendChild(stack.firstElementChild);

        updateStack();

    }

});


// LOAD SAVED CARDS

showCards();