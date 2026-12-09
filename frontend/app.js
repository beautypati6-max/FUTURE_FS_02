const STORAGE_KEY = "leadflow-crm-leads";

let leads = [];

try {
  leads = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
} catch {
  leads = [];
}

const addLeadBtn = document.getElementById("addLeadBtn");
const searchInput = document.getElementById("searchInput");
const leadsTable = document.getElementById("leadsTable");

function saveLeads() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, function (char) {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    };

    return entities[char];
  });
}

function updateDashboardCounts() {
  document.getElementById("totalLeads").textContent = leads.length;

  document.getElementById("newLeads").textContent =
    leads.filter(lead => lead.status === "New").length;

  document.getElementById("contactedLeads").textContent =
    leads.filter(lead => lead.status === "Contacted").length;

  document.getElementById("convertedLeads").textContent =
    leads.filter(lead => lead.status === "Converted").length;
}

function renderLeads() {
  const searchTerm = searchInput.value.toLowerCase();

  const filteredLeads = leads.filter(lead =>
    lead.name.toLowerCase().includes(searchTerm) ||
    lead.email.toLowerCase().includes(searchTerm)
  );

  if (filteredLeads.length === 0) {
    leadsTable.innerHTML = `
      <tr>
        <td colspan="6">
          No leads found. Add a new lead to get started.
        </td>
      </tr>
    `;
  } else {
    leadsTable.innerHTML = filteredLeads.map(lead => {
      const statusClass = lead.status.toLowerCase();

      return `
        <tr>
          <td><strong>${escapeHTML(lead.name)}</strong></td>

          <td>${escapeHTML(lead.email)}</td>

          <td>${escapeHTML(lead.source)}</td>

          <td>
            <select
              class="status ${statusClass}"
              onchange="updateStatus('${lead.id}', this.value)"
            >
              <option value="New" ${lead.status === "New" ? "selected" : ""}>
                New
              </option>

              <option value="Contacted" ${lead.status === "Contacted" ? "selected" : ""}>
                Contacted
              </option>

              <option value="Converted" ${lead.status === "Converted" ? "selected" : ""}>
                Converted
              </option>
            </select>
          </td>

          <td>
            <input
              type="text"
              value="${escapeHTML(lead.notes)}"
              placeholder="Add a note"
              onchange="updateNotes('${lead.id}', this.value)"
            >
          </td>

          <td>
            <button
              class="btn-secondary"
              onclick="deleteLead('${lead.id}')"
            >
              Delete
            </button>
          </td>
        </tr>
      `;
    }).join("");
  }

  updateDashboardCounts();
}

function addLead() {
  const name = prompt("Enter lead's full name:");

  if (!name || !name.trim()) {
    return;
  }

  const email = prompt("Enter lead's email address:");

  if (!email || !email.trim()) {
    return;
  }

  const source = prompt(
    "Where did this lead come from?",
    "Website"
  );

  const notes = prompt(
    "Add any notes or follow-up details:",
    ""
  );

  const newLead = {
    id: Date.now().toString(),
    name: name.trim(),
    email: email.trim(),
    source: source ? source.trim() : "Website",
    status: "New",
    notes: notes ? notes.trim() : ""
  };

  leads.push(newLead);

  saveLeads();
  renderLeads();
}

function updateStatus(id, newStatus) {
  const lead = leads.find(item => item.id === id);

  if (lead) {
    lead.status = newStatus;
    saveLeads();
    renderLeads();
  }
}

function updateNotes(id, newNotes) {
  const lead = leads.find(item => item.id === id);

  if (lead) {
    lead.notes = newNotes;
    saveLeads();
  }
}

function deleteLead(id) {
  const confirmed = confirm(
    "Are you sure you want to delete this lead?"
  );

  if (!confirmed) {
    return;
  }

  leads = leads.filter(item => item.id !== id);

  saveLeads();
  renderLeads();
}

addLeadBtn.addEventListener("click", addLead);

searchInput.addEventListener("input", renderLeads);

renderLeads();
