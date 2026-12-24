import {
    renderStudents,
    newNumber
} from './ui.js';

import {
    applyFilters,
    sortStudents
} from './filters.js';
import {getStudents,addStudent,updateNumber,deleteStudent} from './api.js';
import { debounce, throttle } from './utils.js';

//student search functionality

//students array
export let students = [];

async function loadStudents(){
    document.getElementById("message").innerText = "";

    const div = document.getElementById("studentContainer");
    div.innerText = "Loading users...";
    const button = document.getElementById("loadStudents")
    button.disabled = true;

    try{
        const data = await getStudents();
        students = data;
       refreshStudents();
    }
    catch(e){
        document.getElementById("studentContainer").innerHTML = "";
        const div = document.getElementById("message");
        div.innerText = e.message;
    }
    finally{
        const button = document.getElementById("loadStudents")
        button.disabled = false;
    }
    
}
export function getInputDetails(){
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    
    return {name,email,phone};

}
async function updateStudent(id,number){

    if(number === ""){
        throw new Error("Enter a number");
    }
    
    const oldStudent = students.find((s)=>s.id===id);
    if (!oldStudent) {
        throw new Error("Student not found");
    }
    const updatedStudent = await updateNumber(id,number);
    oldStudent.phone = updatedStudent.phone;

}

export function refreshStudents() {

    const nameTerm = document.getElementById("searchInput").value;
    const emailTerm = document.getElementById("emailFilter").value;
    const sortTerm = document.getElementById("sortFilter").value;

    const filteredStudents = applyFilters(students,nameTerm, emailTerm);

    const sortedStudents = sortStudents(filteredStudents, sortTerm);

    renderStudents(sortedStudents);
}
const container = document.getElementById("studentContainer");

container.addEventListener("click", async(event) => {

    if (event.target.classList.contains("updateBtn")) {
        const div = event.target.closest(".user-card");
       
        if (!div.querySelector(".inputNumber")) {
            newNumber(div);
        }
        
    }

    if(event.target.classList.contains("replaceNumberBtn")){
        const id = Number(event.target.closest("div").dataset.id);
       
        const div = event.target.closest(".user-card");
        
        const input = div.querySelector(".inputNumber");
        const number = input.value;

        //patch request
        try{
            await updateStudent(id,number);
            refreshStudents(); 
        }
        catch(e){
            const div = document.getElementById("message");
            div.innerText = e.message;
        }

    }

    if(event.target.classList.contains("delBtn")){
        const id = Number(event.target.closest("div").dataset.id);
        try{
            if (!confirm("Are you sure you want to delete this student?")) {
                return;
            }
            const deleted = await deleteStudent(id);
            if(deleted){
                students = students.filter((s)=>s.id !== id);
               refreshStudents(); 
            } 
        }
        catch(e){
            const div = document.getElementById("message");
            div.innerText = e.message;
        }
        
    }

});
document.getElementById("loadStudents").addEventListener("click",loadStudents);
document.getElementById("studentForm").addEventListener("submit",async(event)=>{
    try{
        event.preventDefault();
        document.getElementById("message").innerText = "";
        const button = document.getElementById("submitBtn")
        button.disabled = true;
        const inputData = getInputDetails();

        const newStudent = await addStudent(inputData);
        students.push(newStudent);
        refreshStudents();
        document.getElementById("studentForm").reset();

    }
    catch(e){
        
         const div = document.getElementById("message");
        div.innerText = e.message;
    }
    finally{
        const button = document.getElementById("submitBtn")
        button.disabled = false;
    }
});
const searchInput = document.getElementById("searchInput");

searchInput.addEventListener(
    "input",
    debounce(refreshStudents, 500)
);
document.getElementById("emailFilter").addEventListener("change", refreshStudents);
document.getElementById("sortFilter").addEventListener("change",refreshStudents);