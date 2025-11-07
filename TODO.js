
    const taskList = document.getElementById('taskList');
    const newTaskInput = document.getElementById('newTask');
    const newDeadlineInput = document.getElementById('newDeadline');
    const addBtn = document.getElementById('addBtn');
    const searchInput = document.getElementById('search');

    let tasks = JSON.parse(localStorage.getItem('tasks') || '[]');

    function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

    function renderTasks(filter = '') {
    taskList.innerHTML = '';
    const lowerFilter = filter.toLowerCase();

    tasks.forEach((task, index) => {
    if (filter.length >= 2 && !task.text.toLowerCase().includes(lowerFilter)) return;

    const li = document.createElement('li');
    const span = document.createElement('span');
    span.className = 'task-text';


    if (filter.length >= 2) {
    const regex = new RegExp(`(${filter})`, 'gi');
    span.innerHTML = task.text.replace(regex, '<span class="highlight">$1</span>');
} else {
    span.textContent = task.text;
}


    if (task.deadline) {
    const deadline = document.createElement('small');
    deadline.textContent = `Termin: ${new Date(task.deadline).toLocaleString()}`;
    li.appendChild(deadline);
}


    span.addEventListener('click', () => startEditing(index, span));

    const delBtn = document.createElement('button');
    delBtn.className = 'delete-btn';
    delBtn.innerHTML = '🗑️';
    delBtn.addEventListener('click', () => {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks(searchInput.value);
});

    li.prepend(span);
    li.appendChild(delBtn);
    taskList.appendChild(li);
});
}

    function startEditing(index, spanElement) {
    const input = document.createElement('input');
    input.type = 'text';
    input.value = tasks[index].text;
    input.style.width = '100%';
    spanElement.replaceWith(input);
    input.focus();

    function finishEdit() {
    const newText = input.value.trim();
    if (newText.length >= 3 && newText.length <= 255) {
    tasks[index].text = newText;
    saveTasks();
}
    renderTasks(searchInput.value);
    document.removeEventListener('click', outsideClick);
}

    function outsideClick(e) {
    if (e.target !== input) finishEdit();
}

    input.addEventListener('keydown', e => {
    if (e.key === 'Enter') finishEdit();
});

    setTimeout(() => document.addEventListener('click', outsideClick));
}

    addBtn.addEventListener('click', () => {
    const text = newTaskInput.value.trim();
    const deadline = newDeadlineInput.value ? new Date(newDeadlineInput.value) : null;

    if (text.length < 3 || text.length > 255) {
    alert('Zadanie musi mieć od 3 do 255 znaków.');
    return;
}

    if (deadline && deadline < new Date()) {
    alert('Data musi być w przyszłości.');
    return;
}

    tasks.push({ text, deadline });
    saveTasks();
    newTaskInput.value = '';
    newDeadlineInput.value = '';
    renderTasks(searchInput.value);
});

    searchInput.addEventListener('input', () => {
    renderTasks(searchInput.value);
});

    renderTasks();
