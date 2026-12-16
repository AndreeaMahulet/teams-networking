var teams = [
  {
    group: "Gr.1",
    members: "Darius, Nicolae, Flaviu",
    name: "Demo 1",
    url: "https://react-basics.github.io/"
  },
  {
    group: "Gr.2",
    members: "Adela, Nicolae, Andreea",
    name: "Demo 2",
    url: "https://react-basics.github.io/"
  }
];

function createTable() {
  const tableTpl = `
    <table border="1"> 
        <thead>
        <tr>
            <th>Groups</th>
            <th>Members</th>
            <th>Project Name</th>
            <th>Project URL</th>
        </tr>
        </thead>
        <tbody>
        </tbody>
    </table>
    `;
  document.body.innerHTML = tableTpl;
}
function inputData() {
  const r = teams.map(team => {
    const row = `<tr>
  <td>${team.group}</td>
  <td>${team.members}</td>
  <td>${team.name}</td>
  <td>${team.url}</td>
  </tr>`;
    return row;
  });
  document.querySelector("tbody").innerHTML = r.join("");
}
createTable();
inputData();
