const username = document.getElementById("username");
const age = document.getElementById("age");
const email = document.getElementById("email");

const usernameError = document.getElementById("usernameError");
const ageError = document.getElementById("ageError");
const emailError = document.getElementById("emailError");

const submitBtn = document.getElementById("submitBtn");
const tableBody = document.getElementById("tableBody");
const alertBox = document.getElementById("alert");

const deleteModal = document.getElementById("deleteModal");
const cancelDelete = document.getElementById("cancelDelete");
const confirmDelete = document.getElementById("confirmDelete");

const deleteToast = document.getElementById("deleteToast");

let users = JSON.parse(localStorage.getItem("users")) || [];

let editIndex = null;
let deleteIndex = null;

displayUsers();

submitBtn.addEventListener("click", function (e) {
    e.preventDefault();

    clearErrors();

    let valid = true;

    // Username
    if (username.value.trim() === "") {
        showError(usernameError, username, "Username is required.");
        valid = false;
    } else if (username.value.trim().length < 3) {
        showError(usernameError, username, "Username must be at least 3 characters.");
        valid = false;
    }

    // Age
    if (age.value === "") {
        showError(ageError, age, "Age is required.");
        valid = false;
    } else if (+age.value < 1 || +age.value > 120) {
        showError(ageError, age, "Age must be between 1 and 120.");
        valid = false;
    }

    // Email (نخلي المتصفح يتحقق منه)
    
    if (!email.checkValidity()) {
        email.reportValidity();
        valid = false;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email.value.trim() === "") {
    
        emailError.textContent = "Email is required.";
        emailError.classList.remove("hidden");
        email.classList.add("border-red-500");
        valid = false;
    
    } else if (!emailPattern.test(email.value.trim())) {
    
        emailError.textContent = "Please enter a valid email address.";
        emailError.classList.remove("hidden");
        email.classList.add("border-red-500");
        valid = false;
    }
    if (!valid) return;
    

    const user = {
        name: username.value.trim(),
        age: Number(age.value),
        email: email.value.trim()
    };

    if (editIndex === null) {
        users.push(user);
        showAlert();
    } else {
        users[editIndex] = user;
        editIndex = null;
        submitBtn.textContent = "Create User";
    }

    localStorage.setItem("users", JSON.stringify(users));
    displayUsers();
    clearInputs();
});

//  DISPLAY 
function displayUsers() {
    tableBody.innerHTML = "";

    users.forEach((user, index) => {
        tableBody.innerHTML += `
        <tr class="border-t border-slate-700">
            <td class="p-4">${index + 1}</td>
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${user.age}</td>
            <td class="space-x-2">

                <button onclick="editUser(${index})"
                    class="bg-yellow-500 hover:bg-yellow-600 text-black px-3 py-1 rounded">
                    Edit
                </button>

                <button onclick="deleteUser(${index})"
                    class="bg-red-600 hover:bg-red-700 px-3 py-1 rounded">
                    Delete
                </button>

            </td>
        </tr>
        `;
    });
}

//  DELETE 
function deleteUser(index) {
    deleteIndex = index;
    deleteModal.classList.remove("hidden");
}

cancelDelete.addEventListener("click", () => {
    deleteModal.classList.add("hidden");
    deleteIndex = null;
});

confirmDelete.addEventListener("click", () => {

    if (deleteIndex !== null) {
        users.splice(deleteIndex, 1);
        localStorage.setItem("users", JSON.stringify(users));
        displayUsers();
        showDeleteToast();
    }

    deleteModal.classList.add("hidden");
    deleteIndex = null;
});

//  EDIT 
function editUser(index) {
    username.value = users[index].name;
    age.value = users[index].age;
    email.value = users[index].email;

    editIndex = index;
    submitBtn.textContent = "Update User";

    clearErrors();
}

//  HELPERS 
function clearInputs() {
    username.value = "";
    age.value = "";
    email.value = "";
}

function clearErrors() {
    usernameError.classList.add("hidden");
    ageError.classList.add("hidden");
    emailError.classList.add("hidden");

    username.classList.remove("border-red-500");
    age.classList.remove("border-red-500");
    email.classList.remove("border-red-500");
}

function showError(element, input, message) {
    element.textContent = message;
    element.classList.remove("hidden");
    input.classList.add("border-red-500");
}

//  ALERT (CREATE) 
function showAlert() {
    alertBox.classList.remove("hidden");

    setTimeout(() => {
        alertBox.classList.add("hidden");
    }, 2000);
}

//  DELETE TOAST 
function showDeleteToast() {
    deleteToast.classList.remove("hidden", "translate-x-full", "opacity-0");
    deleteToast.classList.add("translate-x-0", "opacity-100");

    setTimeout(() => {
        deleteToast.classList.add("translate-x-full", "opacity-0");
    }, 2000);
}