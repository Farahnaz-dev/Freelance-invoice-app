import { clients, invoices } from "./data.js";
import { fetchQuote } from "./utils.js";

document.getElementById("totalClients").textContent = clients.length;

document.getElementById("totalInvoices").textContent = invoices.length;

const revenue = invoices.reduce((total, invoice) => {
  return total + Number(invoice.amount);
}, 0);

document.getElementById("totalRevenue").textContent = `$${revenue}`;

const paidInvoices = invoices.filter(invoice => invoice.paid);

document.getElementById("paidInvoices").textContent = paidInvoices.length;

async function loadQuote(){

  const quote = await fetchQuote();

  document.getElementById("quoteText").textContent = quote.text;

  document.getElementById("quoteAuthor").textContent = `— ${quote.author}`;
}

loadQuote();