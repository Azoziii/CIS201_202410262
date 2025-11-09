const Students =  [
    { ID:101,Name:'Abdulaziz',Phone:'123-456-789',Major:'SE'},
    { ID:102,Name:'Saud',Phone:'123-456-789',Major:'NES'},
    { ID:103,Name:'Mohammed',Phone:'123-456-789',Major:'SE'},
    { ID:104,Name:'Faris',Phone:'123-456-789',Major:'NES'},
    { ID:105,Name:'Rayan',Phone:'123-456-789',Major:'SE'}
];

function filterStudents(Major){
const filteredStudents = Students.filter(Student => Student.Major === Major);

displayStudents(filteredStudents);
}
function displayStudents(filteredStudents){
    const tableBody= document.getElementById('studentTable').getElementsByTagName('tbody')[0];
    tableBody.innerHTML = '';
    filteredStudents.forEach(Student => {
        const row = tableBody.insertRow();
        row.innerHTML = `
        <td>${Student.ID}</td>
        <td>${Student.Name}</td>
        <td>${Student.Phone}</td>
        <td>${Student.Major}</td>
        `;
       
        
        
    });
}