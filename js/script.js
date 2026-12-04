const button = document.querySelector('.add-task');
const input = document.querySelector('.input-task');
const copmplete_list = document.querySelector('.list-task');

let list = []

function new_task() {
    if (input.value.trim() === '') {
        alert('Por favor, escreva algo antes de adicionar uma tarefa.');
        return; 
    }
    list.push({
        task: input.value,
        conclude: false
    })

    input.value = ''

    show_task()
}

function show_task (){

    copmplete_list.textContent = '';
    list.forEach((item, index) => {
        const li = document.createElement('li');
        li.className = item.conclude ? 'task done' : 'task';

        const check = document.createElement('img');
        check.src = './assets/img/check.png';
        check.alt = 'check';
        check.addEventListener('click', () => conclude_task(index));

        const description = document.createElement('p');
        description.textContent = item.task;

        const trash = document.createElement('img');
        trash.src = './assets/img/trash.png';
        trash.alt = 'trash';
        trash.addEventListener('click', () => deleteItem(index));

        li.append(check, description, trash);
        copmplete_list.appendChild(li);
    });

    localStorage.setItem('lista', JSON.stringify(list))
}

function conclude_task (index){
    list[index].conclude = !list[index].conclude

    show_task()
}

function deleteItem (index){
  list.splice(index, 1)

  show_task()
}

function reloadScreen(){
    const taskLocalStorege = localStorage.getItem('lista')

    if (taskLocalStorege){
    list = JSON.parse(taskLocalStorege);
    }
    show_task()
}



reloadScreen();
button.addEventListener('click', new_task);