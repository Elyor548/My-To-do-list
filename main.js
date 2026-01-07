const InputForTask = document.querySelector('#input')
const Button = document.querySelector('#btn')
const CreatNewTask = document.querySelector('#newTask')

let task = JSON.parse(localStorage.getItem('tasks')) || [];
Button.addEventListener('click' , (e) => {
    let newTask = InputForTask.value
    const clearTask = newTask.trim()
    const NewObjTask = {
        text: clearTask,
        id : Date.now(),
        completed: false
    }
    if (clearTask !== "") {
        task.push(NewObjTask)
        renderTasks()
        InputForTask.value = "";
    } else {
        alert ('write your task')
    }

})


CreatNewTask.addEventListener('click' ,  (a) => {
    if (a.target.classList.contains('delete-btn')) {
        const idToDelete = Number(a.target.dataset.id);
        task = task.filter( (element) => element.id !==idToDelete  );
        renderTasks()
    }
})


function renderTasks() {
    CreatNewTask.innerHTML = "";
    task.forEach((item) => { 
        CreatNewTask.innerHTML += 
        `<section>
        <div class="task-item">${item.text}</div>
        <button class="delete-btn" data-id="${item.id}">delete</button>
        </section>
        `
        
    })
    localStorage.setItem('tasks', JSON.stringify(task));
}
renderTasks();