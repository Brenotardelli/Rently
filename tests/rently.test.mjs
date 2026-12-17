import { migrateLegacyTravel } from "../src/services/travelStorage.ts";
import { getRoomError } from "../src/pages/checkout/getCheckoutRoom.ts";
import test from "node:test";
import assert from "node:assert/strict";
import { addDays, getNights, getStayTotal, isCalendarDate } from "../src/utils/stay.ts";
import { sortStays } from "../src/utils/sortStays.ts";
import { addTrip, getSavedTripStatus, groupTrips, parseTravelData } from "../src/services/trips.ts";
import { validatePayment } from "../src/pages/checkout/paymentValidation.ts";

const booking = {
  reference: "RNT-1", propertyId: 7, propertyName: "Example", destination: null, imageUrl: "",
  roomName: null, breakfastIncluded: false, guests: 2, checkIn: "2028-03-25", checkOut: "2028-03-27",
  total: 240, currency: "EUR", firstName: "Test", lastName: "Guest", email: "guest@example.com",
};

test("dates reject invalid calendars, past checkout and zero nights", () => {
  assert.equal(isCalendarDate("2027-02-29"), false);
  assert.equal(addDays("2028-02-28", 1), "2028-02-29");
  assert.equal(getNights(booking.checkIn, booking.checkIn), 0);
  assert.equal(getNights(booking.checkOut, booking.checkIn), 0);
  assert.equal(getNights(booking.checkIn, booking.checkOut), 2);
});

test("stay prices use cents", () => {
  assert.equal(getStayTotal(19.99, 3), 59.97);
});

test("duplicate submissions reuse the original reference without storing guest or payment information", () => {
  const trips = [];
  addTrip(trips, { ...booking, securityCode: "123", phone: "demo", cardNumber: "demo" });
  assert.equal(addTrip(trips, { ...booking }).reference, "RNT-1");
  assert.equal(trips.length, 1);
  for (const key of ["email", "firstName", "lastName", "securityCode", "phone", "cardNumber"]) {
    assert.equal(key in trips[0], false);
  }
  assert.deepEqual(parseTravelData(JSON.stringify({ trips, favorites: [7] })), { trips, favorites: [7] });
});

test("separate checkouts for matching dates and hotel retain their own totals and references", () => {
  const trips = [];
  addTrip(trips, booking);
  addTrip(trips, { ...booking, firstName: "Pedro", reference: "RNT-2", total: 300 });
  assert.deepEqual(trips.map(({ reference, total }) => [reference, total]), [["RNT-1", 240], ["RNT-2", 300]]);
});

test("confirmation follows the saved reference after cancellation and rebooking", () => {
  const data = parseTravelData(null);
  assert.equal(getSavedTripStatus(null, booking.reference), "unavailable");
  assert.equal(getSavedTripStatus(data, booking.reference), "missing");
  addTrip(data.trips, booking);
  assert.equal(getSavedTripStatus(data, booking.reference), "confirmed");
  data.trips[0].cancelled = true;
  addTrip(data.trips, { ...booking, reference: "RNT-2" });
  assert.equal(getSavedTripStatus(data, booking.reference), "cancelled");
  assert.equal(getSavedTripStatus(data, "RNT-2"), "confirmed");
});

test("a stay is past on checkout day, and a cancelled stay can be rebooked", () => {
  const trips = [];
  addTrip(trips, booking);
  assert.equal(groupTrips(trips, "2028-03-26").upcoming.length, 1);
  assert.equal(groupTrips(trips, "2028-03-27").past.length, 1);
  trips[0].cancelled = true;
  addTrip(trips, { ...booking, reference: "RNT-2" });
  const result = groupTrips(trips, "2028-03-20");
  assert.equal(result.cancelled.length, 1);
  assert.equal(result.upcoming[0].reference, "RNT-2");
});

test("invalid storage is rejected and empty storage starts clean", () => {
  assert.deepEqual(parseTravelData(null), { trips: [], favorites: [] });
  assert.throws(() => parseTravelData("invalid"));
  assert.throws(() => parseTravelData('{"trips":[null],"favorites":[]}'));
  assert.throws(() => addTrip([], { ...booking, guests: 5 }));
});

test("destination sorting ignores retired filters and preserves the original catalog order", () => {
  const stays = [100, 130, 200].map((price_per_night, i) => ({ price_per_night, rating: [8, 9, 7][i] }));
  const result = sortStays(stays, new URLSearchParams("minPrice=500&stars=4&rating=10&sort=high"));
  assert.deepEqual(result.items.map(item => item.price_per_night), [200, 130, 100]);
  assert.deepEqual(sortStays(stays, new URLSearchParams("sort=rating")).items.map(item => item.rating), [9, 8, 7]);
  assert.deepEqual(stays.map(item => item.price_per_night), [100, 130, 200]);
});

test("pagination bounds and sort order", () => {
  const stays = Array.from({ length: 8 }, (_, i) => ({ price_per_night: 100 - i, rating: i }));
  const result = sortStays(stays, new URLSearchParams("sort=low&page=99"));
  assert.equal(result.page, 2);
  assert.deepEqual(result.items.map(item => item.price_per_night), [99, 100]);
});

test("simulated checkout rejects expired cards, invalid lengths and non-numeric codes", () => {
  const original = globalThis.HTMLInputElement;
  class Field {
    constructor(value) { this.value = value; }
    setCustomValidity(message) { this.error = message; }
  }
  globalThis.HTMLInputElement = Field;
  try {
    function valid(overrides) {
      const values = { cardholder: "Ana Silva", cardNumber: "1234 5678 9012 3456", expiry: "12/99", securityCode: "012", ...overrides };
      const fields = Object.fromEntries(Object.entries(values).map(([k, value]) => [k, new Field(value)]));
      return validatePayment({
        elements: { namedItem: key => fields[key] },
        reportValidity: () => !Object.values(fields).some(field => field.error),
      });
    }
    assert.equal(valid({}), true);
    for (const bad of [{ expiry: "01/01" }, { expiry: "13/99" }, { cardNumber: "1234" }, { securityCode: "abc" }, { securityCode: "1234" }]) {
      assert.equal(valid(bad), false);
    }
  } finally {
    if (original) globalThis.HTMLInputElement = original;
    else delete globalThis.HTMLInputElement;
  }
});

test("legacy import is account scoped and removes only an unchanged, acknowledged record", async (t) => {
  const key = "rently:travel:v1:alice";
  const raw = JSON.stringify({ trips: [booking], favorites: [7] });
  const records = new Map([[key, raw], ["rently:travel:v1:bob", raw]]);
  const original = Object.getOwnPropertyDescriptor(globalThis, "localStorage");
  Object.defineProperty(globalThis, "localStorage", { configurable: true, value: {
    getItem: (id) => records.get(id) ?? null,
    removeItem: (id) => records.delete(id),
  } });
  t.after(() => {
    if (original) Object.defineProperty(globalThis, "localStorage", original);
    else delete globalThis.localStorage;
  });

  await assert.rejects(migrateLegacyTravel("alice", async () => { throw Error("offline"); }));
  assert.equal(records.get(key), raw);
  await migrateLegacyTravel("alice", async () => { records.set(key, raw + " "); });
  assert.equal(records.get(key), raw + " ");
  await migrateLegacyTravel("alice", async (owner, data) => {
    assert.equal(owner, "alice");
    assert.deepEqual(data, JSON.parse(raw));
  });
  assert.equal(records.has(key), false);
  assert.equal(records.get("rently:travel:v1:bob"), raw);
  await migrateLegacyTravel("alice", async () => assert.fail("Already imported"));
});

test("checkout requires a room with enough capacity", () => {
  assert.ok(getRoomError(undefined, "2"));
  assert.ok(getRoomError({ max_guests: 2 }, "3"));
  assert.equal(getRoomError({ max_guests: 2 }, "2"), "");
});
