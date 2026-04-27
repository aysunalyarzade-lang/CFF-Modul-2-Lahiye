
// const taskInput = document.querySelector('.myInput');
// const addButton = document.querySelector('.add');
// const listContainer = document.querySelector('.list-container');



const taskInput = document.querySelector('.myInput');
const addButton = document.querySelector('.add');
const listContainer = document.querySelector('.list-container');
const sortButton = document.querySelector('.whitebottom');
const clearInputBtn = document.querySelector('.whitedelete');
let isAscending = true;

clearInputBtn.addEventListener('click', () =>{
    taskInput.value = "";
    taskInput.focus();

}
);
function addTask(){

    const taskValue = taskInput.value.trim();
    if (taskValue !== ""){
        const newListItem = document.createElement('li');

        newListItem.innerHTML = `
        <div class="box">
        <span class="text-content" style="color: black;">${taskValue}</span>
        <img src="./imagesss/whitedelete.svg" class="whitedelete-icon" alt="delete" style="width: 18px; cursor: pointer; opacity: 0.5;">
        </div>
        
        `;
        listContainer.prepend(newListItem);
        taskInput.value = "";
        newListItem.querySelector('.whitedelete-icon').addEventListener('click', () => {
        newListItem.remove();
    
        });
    }
}

function sortTasks() {
    const items = Array.from(listContainer.children);
    if (items.length === 0) return;


    items.sort((a, b) => {
        const textA = a.querySelector('.text-content').innerText.toLowerCase();
        const textB = b.querySelector('.text-content').innerText.toLowerCase();
        
        return isAscending ? textA.localeCompare(textB) : textB.localeCompare(textA);

    });
    
    listContainer.innerHTML = "";
    items.forEach(item => listContainer.appendChild(item));
    isAscending = !isAscending;

sortButton.style.transform = isAscending ? "rotate(0deg)" : "rotate(180deg)";}
addButton.addEventListener('click', addTask);
sortButton.addEventListener('click', sortTasks);
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTask();



});