
function employeedetails() {
    fetch("http://localhost:8080/employee")
    .then((res) =>  res.json())
    .then((employees) =>{

        const dataset = document.getElementById("employeetable");

        employees.forEach(emp => {
            var row = `<tr>
    <td>${emp.e_rollno}</td>
    <td>${emp.e_name}</td>
    <td>${emp.e_salary}</td>
    <td>${emp.e_id}</td>
    <td>${emp.e_work_status}</td>
             </tr>`

             dataset.innerHTML+= row;
        });   
});
}