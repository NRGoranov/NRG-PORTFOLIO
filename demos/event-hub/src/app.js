import QRCode from "qrcode";
import { checkInTicket, createEvent, reserveTicket, sampleEvent } from "./event.js";

const key = "nrg-event-hub-v1";
const initial = { event: sampleEvent, tickets: [] };
let state = initial;
try {
  const saved = JSON.parse(localStorage.getItem(key) ?? "null");
  if (saved?.event?.id && Array.isArray(saved.tickets)) state = saved;
} catch {
  // The demo can run for the current page when browser storage is unavailable.
}
function save(next) {
  state = next;
  try { localStorage.setItem(key, JSON.stringify(next)); } catch {}
  render();
}

const element = id => document.getElementById(id);
const eventForm = element("event-form");
const ticketForm = element("ticket-form");
const checkInForm = element("check-in-form");
const checkInInput = checkInForm.elements.namedItem("code");
let currentTicket;
function render() {
  const { event, tickets } = state;
  const activeTickets = tickets.filter(ticket => ticket.eventId === event.id);
  element("stat-event").textContent = event.name;
  element("stat-issued").textContent = String(activeTickets.length);
  element("stat-checked").textContent = String(activeTickets.filter(ticket => ticket.checkedIn).length);
  element("event-summary").textContent = `${event.date} · ${event.venue}`;
  element("empty").hidden = activeTickets.length > 0;
  element("attendees").replaceChildren(...activeTickets.map(ticket => {
    const row = document.createElement("li");
    const name = document.createElement("span");
    const status = document.createElement("span");
    name.textContent = ticket.name;
    status.textContent = ticket.checkedIn ? "Checked in" : "Ticket issued";
    row.append(name, status);
    return row;
  }));
}
for (const field of ["name", "date", "venue"]) eventForm.elements.namedItem(field).value = state.event[field];

eventForm.addEventListener("submit", event => {
  event.preventDefault();
  try {
    const next = createEvent(Object.fromEntries(new FormData(eventForm)), crypto.randomUUID());
    save({ ...state, event: next });
    currentTicket = undefined;
    element("ticket").hidden = true;
    element("ticket-status").textContent = "";
    element("check-in-status").textContent = "";
    element("event-status").textContent = `${next.name} is ready for demo tickets.`;
  } catch (error) {
    element("event-status").textContent = error.message;
  }
});
ticketForm.addEventListener("submit", async event => {
  event.preventDefault();
  try {
    const code = `EH-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
    const ticket = reserveTicket(state.event, ticketForm.elements.namedItem("attendee").value, code);
    currentTicket = ticket;
    save({ ...state, tickets: [...state.tickets, ticket] });
    element("ticket-name").textContent = ticket.name;
    element("ticket-code").textContent = ticket.code;
    element("ticket").hidden = false;
    element("ticket-status").textContent = "Demo ticket issued.";
    await QRCode.toCanvas(element("ticket-qr"), `${location.origin}/#check-in=${ticket.code}`, { width: 168, margin: 2 });
  } catch (error) {
    element("ticket-status").textContent = error.message;
  }
});
element("send-to-desk").addEventListener("click", () => {
  if (!currentTicket) return;
  checkInInput.value = currentTicket.code;
  checkInInput.focus();
});
checkInForm.addEventListener("submit", event => {
  event.preventDefault();
  try {
    const result = checkInTicket(state.tickets, state.event.id, checkInInput.value);
    save({ ...state, tickets: result.tickets });
    element("check-in-status").textContent = `${result.ticket.name} checked in.`;
  } catch (error) {
    element("check-in-status").textContent = error.message;
  }
});
function readTicketLink() {
  const match = location.hash.match(/^#check-in=(EH-[A-F0-9]{8})$/i);
  if (!match) return;
  checkInInput.value = match[1];
  checkInInput.focus();
}
window.addEventListener("hashchange", readTicketLink);
render();
readTicketLink();

const film = element("film");
const scene = film.closest(".film");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
if (!reducedMotion.matches) {
  film.src = "/event-film.mp4";
  film.preload = "auto";
  let frame = 0;
  function paint() {
    frame = 0;
    if (!Number.isFinite(film.duration) || !film.duration || film.seeking) return;
    const distance = Math.max(1, scene.offsetHeight - film.parentElement.offsetHeight);
    const progress = Math.min(1, Math.max(0, -scene.getBoundingClientRect().top / distance));
    film.currentTime = progress * Math.max(0, film.duration - 0.06);
  }
  function queuePaint() {
    if (!frame) frame = requestAnimationFrame(paint);
  }
  film.addEventListener("loadeddata", queuePaint);
  film.addEventListener("seeked", () => {
    const distance = Math.max(1, scene.offsetHeight - film.parentElement.offsetHeight);
    const progress = Math.min(1, Math.max(0, -scene.getBoundingClientRect().top / distance));
    if (Math.abs(film.currentTime - progress * Math.max(0, film.duration - 0.06)) > 0.08) queuePaint();
  });
  window.addEventListener("scroll", queuePaint, { passive: true });
  window.addEventListener("resize", queuePaint);
}
