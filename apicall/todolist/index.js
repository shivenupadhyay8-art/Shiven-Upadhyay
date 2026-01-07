const inputTask=document.querySelector(".input")
const button=document.querySelector(".btn");
const list=document.querySelector(".taskList");
button.addEventListener("click", fetchData);

function fetchData(){
    const li=document.createElement("li");
    li.textContent=inputTask.value;
    
    const removeBtn=document.createElement("button");
    removeBtn.textContent="remove";

    removeBtn.addEventListener("click",()=>{
        li.remove();
    });
    li.appendChild(removeBtn);
    list.appendChild(li);

                


}