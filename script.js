let TodoList = JSON.parse(localStorage.getItem('todoList')) || [];

displayItems();

function addTodo() {
    const input = document.querySelector('#Todo-input');
    const date = document.querySelector('#Todo-date');
    
    if(!input.value) return alert("Task to likho! ✍️");

    TodoList.push({item: input.value, dueDate: date.value || 'No Date'});
    localStorage.setItem('todoList', JSON.stringify(TodoList));
    
    input.value = '';
    date.value = '';
    displayItems();
}

function finishTask(index) {
    // 1. Confetti Effect
    confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#3b82f6', '#10b981', '#ffffff']
    });

    // 2. Remove after short delay so user sees the effect
    setTimeout(() => {
        TodoList.splice(index, 1);
        localStorage.setItem('todoList', JSON.stringify(TodoList));
        displayItems();
    }, 500);
}

function displayItems() {
    let container = document.querySelector('.Todo-container');
    container.innerHTML = TodoList.map((todo, i) => `
        <div class="todo-item">
            <div class="todo-info">
                <span class="todo-text">${todo.item}</span>
                <span class="todo-date">${todo.dueDate}</span>
            </div>
            <button class="btn-done" onclick="finishTask(${i})">Done ✓</button>
        </div>
    `).join('');
}