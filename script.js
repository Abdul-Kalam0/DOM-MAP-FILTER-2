const employeeData = [
  { id: 1, name: "Alice", experienceInYears: 2 },

  { id: 2, name: "Bob", experienceInYears: 9 },

  { id: 3, name: "Charlie", experienceInYears: 4 },

  { id: 4, name: "John", experienceInYears: 19 },
];

const employeeList = document.querySelector("#emp");

function renderEmp(checked) {
  const checkedRes = checked
    ? employeeData.filter((employee) => employee.experienceInYears > 5)
    : employeeData;

  const employeeHTML = checkedRes.map(
    (employee) =>
      `
    <li>
    <strong>Id:</strong> ${employee.id}<br>
    <strong>Name:</strong> ${employee.name}<br>
    <strong>Experience:</strong> ${employee.experienceInYears}
    <hr>
    </li>
    `
  );
  employeeList.innerHTML = employeeHTML.join(" ");
}

renderEmp(false);

cb.addEventListener("change", function () {
  renderEmp(cb.checked);
});
