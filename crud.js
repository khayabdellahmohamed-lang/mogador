
let ENTITY_KEY = "";
let data = [];
let sortAsc = true;
let currentPage = 1;
let pageSize = 10;

function initEntity(entityName) {
  ENTITY_KEY = entityName;
  data = JSON.parse(localStorage.getItem(ENTITY_KEY)) || [];
  loadTable();
}
function validateInput(input, errorId) {
  if (input.value.trim().length < 3) {
    document.getElementById(errorId).textContent =
      "Minimum 3 caractères requis";
    return false;
  }
  document.getElementById(errorId).textContent = "";
  return true;
}
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("entityForm");
  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const id = document.getElementById("id").value;
    const libelleInput = document.getElementById("libelle");
    const valid = validateInput(libelleInput, "errorLibelle");

    if (!valid) return;

    if (id) {
      const item = data.find((i) => i.id == id);
      item.libelle = libelleInput.value.trim();
      alert(" Mise à jour confirmée");
    } else {
      data.push({
        id: Date.now(),
        libelle: libelleInput.value.trim(),
      });
      alert(" Création réussie");
    }

    localStorage.setItem(ENTITY_KEY, JSON.stringify(data));
    form.reset();
    document.getElementById("id").value = "";
    loadTable();
  });
});
function loadTable() {
  const tbody = document.getElementById("tableBody");
  const search = document.getElementById("search")?.value.toLowerCase() || "";

  let filtered = data.filter((d) =>
    d.libelle.toLowerCase().includes(search)
  );

  const start = (currentPage - 1) * pageSize;
  const paginated = filtered.slice(start, start + pageSize);

  tbody.innerHTML = "";

  paginated.forEach((d) => {
    tbody.innerHTML += `
      <tr>
        <td>${d.libelle}</td>
        <td>
          <button onclick="viewItem(${d.id})">Voir</button>
          <button onclick="editItem(${d.id})">Modifier</button>
          <button onclick="deleteItem(${d.id})">Supprimer</button>
        </td>
      </tr>`;
  });

  renderPagination(filtered.length);
}

function searchChanged() {
  currentPage = 1;
  loadTable();
}

function sortByLibelle() {
  data.sort((a, b) =>
    sortAsc
      ? a.libelle.localeCompare(b.libelle)
      : b.libelle.localeCompare(a.libelle)
  );
  sortAsc = !sortAsc;
  loadTable();
}
function changePageSize(size) {
  pageSize = size;
  currentPage = 1;
  loadTable();
}

function renderPagination(totalItems) {
  const container = document.getElementById("pagination");
  if (!container) return;

  const pages = Math.ceil(totalItems / pageSize);
  container.innerHTML = "";

  for (let i = 1; i <= pages; i++) {
    container.innerHTML += `
      <button onclick="goToPage(${i})"
        ${i === currentPage ? "disabled" : ""}>
        ${i}
      </button>`;
  }
}

function goToPage(page) {
  currentPage = page;
  loadTable();
}

function viewItem(id) {
  const item = data.find((i) => i.id === id);
  alert(`📄 Détails\n\nLibellé : ${item.libelle}`);
}
function editItem(id) {
  const item = data.find((i) => i.id === id);
  document.getElementById("id").value = item.id;
  document.getElementById("libelle").value = item.libelle;
}
function deleteItem(id) {
  if (confirm(" Voulez-vous vraiment supprimer cet élément ?")) {
    data = data.filter((i) => i.id !== id);
    localStorage.setItem(ENTITY_KEY, JSON.stringify(data));
    alert(" Suppression confirmée");
    loadTable();
  }
}
function exportCSV() {
  let csv = "Libelle\n";
  data.forEach((d) => (csv += d.libelle + "\n"));

  const blob = new Blob([csv], { type: "text/csv" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = ENTITY_KEY + ".csv";
  a.click();
}
