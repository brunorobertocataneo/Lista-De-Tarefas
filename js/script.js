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

    let new_li = ''

    list.forEach((item, index) => {

        new_li = new_li + `

        <li class="task ${item.conclude && "done"}">
            <img src="./assets/img/check.png" alt="check" onclick="conclude_task(${index})">
                <p>${item.task}</p>
            <img src="./assets/img/trash.png" alt="trash" onclick="deleteItem(${index})">
        </li>

        `

    })

    copmplete_list.innerHTML = new_li;

    try {
        localStorage.setItem('lista', JSON.stringify(list));
    } catch {
        // A lista continua disponível nesta página mesmo sem persistência.
    }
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
    let saved;
    try {
        saved = JSON.parse(localStorage.getItem('lista'));
    } catch {
        return;
    }

    if (!Array.isArray(saved)) return;

    list = saved.filter(item => item && typeof item.task === 'string' && typeof item.conclude === 'boolean');
    show_task()
}



reloadScreen();
button.addEventListener('click', new_task);
input.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' || event.isComposing) return;
    event.preventDefault();
    new_task();
});