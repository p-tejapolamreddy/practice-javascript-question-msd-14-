document.addEventListener('DOMContentLoaded', () => {
    // Select all necessary DOM elements once for efficiency
    const taskInput = document.getElementById('taskInput');
    const addItemBtn = document.getElementById('addItemBtn');
    const taskList = document.getElementById('taskList');

    // Function to handle adding a new task
    const addTask = () => {
        const taskText = taskInput.value.trim();

        if (taskText === '') {
            // Provide user feedback without creating an element
            alert('Please enter a task name.');
            return;
        }

        // Create the necessary elements for a new task item
        const li = document.createElement('li');
        li.className = 'task-item'; // Assign a professional class for styling

        const taskSpan = document.createElement('span');
        taskSpan.textContent = taskText;

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.className = 'delete-btn';

        // Append the span and button to the new list item
        li.appendChild(taskSpan);
        li.appendChild(deleteBtn);

        // Add the new list item to the task list
        taskList.appendChild(li);

        // Reset the input field and focus on it for the next entry
        taskInput.value = '';
        taskInput.focus();
    };

    // Event listener for the "Add Task" button click
    addItemBtn.addEventListener('click', addTask);

    // Allow adding tasks by pressing the "Enter" key
    taskInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            addTask();
        }
    });

    // Event delegation for deleting tasks
    // This listener is on the parent <ul>, which is more efficient
    taskList.addEventListener('click', (event) => {
        // Check if the clicked element is a delete button
        if (event.target.classList.contains('delete-btn')) {
            // Traverse up the DOM to find the parent <li> and remove it
            event.target.closest('.task-item').remove();
        }
    });
});