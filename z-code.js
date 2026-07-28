export function initTable(data) {
  // const { tableTemplate, rowTemplate} = settings;
  const template = document.getElementById('table');
  const cloneTable = template.cloneNode(true);
  const userTable = cloneTable.firstElementChild;
  return userTable;
}

