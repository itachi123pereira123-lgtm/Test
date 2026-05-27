let ticketID = 1;

function criarTicket(){

const nick = document.getElementById("nick").value;
const categoria = document.getElementById("categoria").value;
const mensagem = document.getElementById("mensagem").value;

if(!nick || !mensagem){
alert("Preencha tudo!");
return;
}

const area = document.getElementById("ticketsArea");

const ticket = document.createElement("div");

ticket.classList.add("ticket-card");

ticket.innerHTML = `

<h3>🎫 Ticket #${ticketID}</h3>

<p>👤 ${nick}</p>

<p>📂 ${categoria}</p>

<p>💬 ${mensagem}</p>

`;

area.prepend(ticket);

ticketID++;

document.getElementById("nick").value = "";
document.getElementById("mensagem").value = "";

}