export const sampleEvent = { id: "sample", name: "Design Sessions Sofia", date: "2027-01-21", venue: "Sofia Design Hall" };

export function createEvent(details, id) {
  const name = details.name.trim();
  const venue = details.venue.trim();
  if (name.length < 2 || venue.length < 2 || !/^\d{4}-\d{2}-\d{2}$/.test(details.date)) {
    throw new Error("Enter an event name, date and venue.");
  }
  return { id, name, venue, date: details.date };
}

export function reserveTicket(event, attendee, code) {
  const name = attendee.trim();
  if (name.length < 2) throw new Error("Enter an attendee name.");
  return { eventId: event.id, code, name, checkedIn: false };
}

export function checkInTicket(tickets, eventId, code) {
  const index = tickets.findIndex(ticket => ticket.eventId === eventId && ticket.code === code.trim().toUpperCase());
  if (index < 0) throw new Error("That ticket does not match this event.");
  const ticket = tickets[index];
  if (ticket.checkedIn) throw new Error(`${ticket.name} has already checked in.`);
  return { ticket, tickets: tickets.map((item, i) => i === index ? { ...item, checkedIn: true } : item) };
}
