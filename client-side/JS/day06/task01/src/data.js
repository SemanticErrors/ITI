const employees = [
    { name: "Ahmed Hassan", position: "Accountant", office: "Cairo", age: 33, startDate: "2008/11/28" },
    { name: "Youssef Marzouk", position: "Chief Executive Officer (CEO)", office: "Alexandria", age: 24, startDate: "2009/10/09" },
    { name: "Omar Farouk", position: "Junior Technical Author", office: "Giza", age: 66, startDate: "2009/01/12" },
    { name: "Khaled Mahmoud", position: "Software Engineer", office: "Cairo", age: 41, startDate: "2012/10/13" },
    { name: "Youssef Ibrahim", position: "Software Engineer", office: "Alexandria", age: 28, startDate: "2011/06/07" },
    { name: "Hossam El-Din", position: "Software Engineer", office: "Giza", age: 38, startDate: "2011/05/03" },
    { name: "Zeyad Nasef", position: "falah mn el menoufia", office: "el zryba", age: 5, startDate: "2025/12/1" },
    { name: "Mahmoud Tarek", position: "Senior Javascript Developer", office: "Cairo", age: 22, startDate: "2012/03/29" }
];

let currentColumn = null;
let sortDirection = true;

function renderTable(data) {
    const tbody = document.querySelector("#employeeTable tbody");
    tbody.innerHTML = "";
    data.forEach(emp => {
        const row = `
        <tr>
            <td>${emp.name}</td>
            <td>${emp.position}</td>
            <td>${emp.office}</td>
            <td>${emp.age}</td>
            <td>${emp.startDate}</td>
        </tr>`;
        tbody.innerHTML += row;
    });
}

function sortTable(column, header) {
    document.querySelectorAll("th").forEach(th => {
        th.classList.remove("active-asc", "active-desc");
    });

    employees.sort((a, b) => {
        if (column === "age") {
            return sortDirection ? a.age - b.age : b.age - a.age;
        } else if (column === "startDate") {
            return sortDirection
                ? new Date(a.startDate) - new Date(b.startDate)
                : new Date(b.startDate) - new Date(a.startDate);
        } else {
            return sortDirection
                ? a[column].localeCompare(b[column])
                : b[column].localeCompare(a[column]);
        }
    });

    header.classList.add(sortDirection ? "active-asc" : "active-desc");
    sortDirection = !sortDirection;

    renderTable(employees);
}

renderTable(employees);
