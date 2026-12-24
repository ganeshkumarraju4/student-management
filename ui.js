export function createStudentCard(student){
    const di = document.createElement("div");
    di.classList.add("user-card")

    const h3 = document.createElement("h3");
    const p2 = document.createElement("p");
    const p3 = document.createElement("p");
    const button = document.createElement("button");
    const delButton = document.createElement("button");

    button.classList.add('updateBtn');
    delButton.classList.add('delBtn');

    h3.innerText = student.name;
    p2.innerText ="Email:"+ student.email;
    p2.classList.add("email");
    p3.innerText ="Mobile no:"+ student.phone;
    p3.classList.add("phone");

    button.innerText = "Update";
    delButton.innerText = 'Delete';
    di.dataset.id = student.id;

    di.appendChild(h3);
    di.appendChild(p2);
    di.appendChild(p3);
    di.appendChild(button);
    di.appendChild(delButton);

    return di;
}

export function newNumber(div){
    const input = document.createElement("input");
    input.type = 'tel';
    input.classList.add("inputNumber");
    input.placeholder = 'Enter a new number';
    const button = document.createElement("button");
    button.innerText = "Replace number";
    button.classList.add("replaceNumberBtn");
    div.appendChild(input);
    div.appendChild(button);
}

export function renderStudents(students){
       
    const div = document.getElementById("studentContainer");

    div.innerHTML = "";
    students.forEach((s)=>{
        div.appendChild(createStudentCard(s));
    })   
}