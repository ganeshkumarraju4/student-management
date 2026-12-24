

export async function getStudents(){
        
    const response = await fetch("https://jsonplaceholder.typicode.com/users");

    if(!response.ok){
        throw new Error("Failed to get students details");
    }
    const data = await response.json();
    if (!Array.isArray(data)) {
        throw new Error("Invalid user data received");
    }
    return data;
}

export async function addStudent(inputData){
    
    const response = await fetch(
        "https://jsonplaceholder.typicode.com/users",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: inputData.name,
                email: inputData.email,
                phone: inputData.phone
            })
        }
    );
    
    if (!response.ok) {
        throw new Error("Failed to add student");
    }
    
    const newStudent = await response.json();
    return newStudent;   
    
}
export async function updateNumber(id,number){

    const response = await fetch(
        `https://jsonplaceholder.typicode.com/users/${id}`,
        {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                phone: number
            })
        }
    );
    if(!response.ok){
        throw new Error("Failed to update the number");
    }
    const updatedStudent = await response.json();
    return updatedStudent;
}

export async function deleteStudent(id){

    const response = await fetch(
        `https://jsonplaceholder.typicode.com/users/${id}`,
        {
            method: "DELETE" 
        });
        if(!response.ok){
            throw new Error("Failed to delete Student");
        }
        return true;
    
}