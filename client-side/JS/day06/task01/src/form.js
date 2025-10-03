document.getElementById("employeeForm").addEventListener("submit", function(e) {
    e.preventDefault();
    const newEmployee = {
    name: document.getElementById("name").value,
    position: document.getElementById("position").value,
    office: document.getElementById("office").value,
    age: parseInt(document.getElementById("age").value),
    startDate: document.getElementById("startDate").value
    };
    employees.push(newEmployee);
    renderTable(employees);
    this.reset();
});