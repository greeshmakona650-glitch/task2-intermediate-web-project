document.getElementById("contactForm")
.addEventListener("submit", function(event) {

    // Prevent page refresh
    event.preventDefault();

    // Get input values
    let name =
        document.getElementById("name").value;

    let email =
        document.getElementById("email").value;

    let message =
        document.getElementById("message").value;

    // Check empty fields
    if (name === "" ||
        email === "" ||
        message === "") {

        alert("Please fill all fields");
        return;
    }

    // Email validation
    let emailPattern =
        /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (!email.match(emailPattern)) {

        alert("Enter valid email");
        return;
    }

    // Success message
    alert("Form Submitted Successfully!");
});


// To-Do List Function
function addTask() {

    let taskInput =
        document.getElementById("taskInput");

    let taskText =
        taskInput.value;

    // Empty task check
    if (taskText === "") {

        alert("Enter a task");
        return;
    }

    // Create list item
    let li =
        document.createElement("li");

    li.textContent =
        taskText;

    // Create remove button
    let removeBtn =
        document.createElement("button");

    removeBtn.textContent =
        "Remove";

    // Remove task
    removeBtn.onclick =
        function () {
            li.remove();
        };

    // Add button to task
    li.appendChild(removeBtn);

    // Add task to list
    document
        .getElementById("taskList")
        .appendChild(li);

    // Clear input field
    taskInput.value = "";
}