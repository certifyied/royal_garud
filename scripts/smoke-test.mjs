// Run while the Next.js server is running, or supply a different base URL.
import assert from "node:assert/strict";

const base = process.env.TEST_URL ?? "http://localhost:3000";
const routes = [
  ["/", "Precision that"],
  ["/about", "Precision That Rises Above."],
  ["/divisions", "Three divisions. One group."],
  ["/aviation-academy", "Royal Garud Aviation Academy"],
  ["/placement-cell", "Royal Garud Aviation Placement Cell"],
  ["/aviation-solutions", "Royal Garud Aviation Solutions"],
  ["/courses", "Royal Garud Aviation Academy."],
  ["/careers", "Royal Garud Aviation Placement Cell."],
  ["/partnerships", "Royal Garud Aviation Solutions."],
  ["/contact", "Student enquiry"],
  ["/contact?type=job-seeker", "Job seeker enquiry"],
  ["/contact?type=employer", "Employer enquiry"],
  ["/contact?type=institution", "Institutional enquiry"],
  ["/privacy", "Data Protection"],
  ["/terms", "Terms of Platform Use"],
  ["/refund-policy", "Cancellation Procedures"],
  ["/delivery-policy", "Programme Delivery"],
  ["/gallery", "Inside Royal Garud."],
  ["/admin", "Operations Control."],
];
for (const [route, heading] of routes) {
  const response = await fetch(new URL(route, base));
  assert.equal(response.status, 200, route);
  const html = await response.text();
  assert.ok(html.includes(heading), `${route}: expected heading "${heading}"`);
  assert.ok(html.includes('id="main"'), `${route}: main landmark missing`);
  console.log("PASS", route);
}
const missing = await fetch(new URL("/non-existent-page-smoke-test", base));
assert.equal(missing.status, 404);
assert.ok((await missing.text()).includes("This page isn"));
console.log("PASS 404");
for (const name of ["hero", "academy", "placement", "solutions"]) {
  const response = await fetch(new URL(`/aviation/${name}.webp`, base));
  assert.equal(response.status, 200);
  assert.ok(response.headers.get("content-type")?.includes("image/webp"));
  console.log("PASS image", name);
}
