import { clients, invoices } from "./data.js";
import { saveToLocalStorage } from "./utils.js";

const invoiceForm = document.getElementById("invoiceForm");

const invoiceList = document.getElementById("invoiceList");

const clientSelect = document.getElementById("clientSelect");

let editId = null;

function loadClients(){

  clientSelect.innerHTML = clients.map(client => `
    <option value="${client.id}">
      ${client.name}
    </option>
  `).join("");
}

function renderInvoices(){

  invoiceList.innerHTML = "";

  invoices.forEach(invoice => {

    const client = clients.find(c => c.id == invoice.clientId);

    invoiceList.innerHTML += `
      <div class="invoice-card">

        <h3>${invoice.service}</h3>

        <p><strong>Client:</strong> ${client?.name}</p>

        <p><strong>Amount:</strong> $${invoice.amount}</p>

        <p><strong>Status:</strong> ${invoice.paid ? "Paid" : "Unpaid"}</p>

        <div class="actions">

          <button onclick="togglePaid(${invoice.id})">
            Toggle Status
          </button>

          <button onclick="editInvoice(${invoice.id})">
            Edit
          </button>

          <button onclick="deleteInvoice(${invoice.id})">
            Delete
          </button>

        </div>

      </div>
    `;
  });
}

invoiceForm.addEventListener("submit", (e) => {

  e.preventDefault();

  const invoiceData = {
    clientId: clientSelect.value,
    service: document.getElementById("service").value,
    description: document.getElementById("description").value,
    amount: document.getElementById("amount").value,
    date: document.getElementById("date").value,
    paid:false
  };

  if(editId){

    const invoice = invoices.find(i => i.id === editId);

    Object.assign(invoice, invoiceData);

    editId = null;

  }else{

    invoices.push({
      id: Date.now(),
      ...invoiceData
    });
  }

  saveToLocalStorage("invoices", invoices);

  renderInvoices();

  invoiceForm.reset();
});

window.togglePaid = function(id){

  const invoice = invoices.find(i => i.id === id);

  invoice.paid = !invoice.paid;

  saveToLocalStorage("invoices", invoices);

  renderInvoices();
}

window.deleteInvoice = function(id){

  const index = invoices.findIndex(i => i.id === id);

  invoices.splice(index,1);

  saveToLocalStorage("invoices", invoices);

  renderInvoices();
}

window.editInvoice = function(id){

  const invoice = invoices.find(i => i.id === id);

  clientSelect.value = invoice.clientId;

  document.getElementById("service").value = invoice.service;

  document.getElementById("description").value = invoice.description;

  document.getElementById("amount").value = invoice.amount;

  document.getElementById("date").value = invoice.date;

  editId = id;
}

loadClients();

renderInvoices();