import test from "node:test";
import assert from "node:assert/strict";
import { createEvent, reserveTicket, checkInTicket } from "./event.js";

test("create, reserve, check in once, and reject tickets from other events", () => {
  const event = createEvent({ name: " Demo ", venue: "Hall", date: "2027-01-21" }, "one");
  const ticket = reserveTicket(event, "Guest", "EH-12345678");
  assert.equal(event.name, "Demo");
  assert.throws(() => checkInTicket([ticket], "another", ticket.code), /does not match/);
  const checked = checkInTicket([ticket], event.id, ticket.code.toLowerCase());
  assert.equal(checked.tickets[0].checkedIn, true);
  assert.throws(() => checkInTicket(checked.tickets, event.id, ticket.code), /already checked in/);
});
