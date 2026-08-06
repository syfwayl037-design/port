
let tasks=[];
function addTasks(){
     var taskname=document.getElementById("input").value
     if (taskname=='' || taskname==null){
      alert('please input task name')
     }else{
       tasks.push({TaskName: taskname, isDone: false})
     }
    readTasks()
    document.getElementById("input").value=''
}

function readTasks() {
document.getElementsByClassName('tasks')[0].innerHTML=''
     for(var index in tasks){
    document.getElementsByClassName('tasks')[0].innerHTML+=
       ` <div id="task" class="${tasks[index].isDone ?'done' :''}">
        <h2>${tasks[index].TaskName}</h2>
        <button class="edit" onclick="ubdateTask(${index})"><i class="bi bi-pencil"></i></button>
        <button class="delet"  onclick="deleteTask(${index})"><i class="bi bi-trash"></i></button>
        <button class="done" onclick="isDone(${index})"><i class="bi bi-check-circle"></i></button>
     </div>`;
 }
}

function deleteTask(index) {
   var confitmed=confirm('you are sure to delete ?'+ tasks[index].TaskName)
   if (confitmed==true){
     tasks.splice(index,1)
     readTasks()
     
   }
}
function ubdateTask(index) {
 var newname=prompt('input new task name')
if (newname=='' || newname==null) {
   alert('please enter value')
}else{
    tasks[index].TaskName=newname

 readTasks()
  }
}
function isDone(index) {
  if(tasks[index].isDone==true){
    tasks[index].isDone=false
  }else{
    tasks[index].isDone=true
  }
   readTasks()
   
}
