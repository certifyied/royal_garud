// Run while the Next.js server is running, or supply a different base URL.
import assert from "node:assert/strict";

const base = process.env.TEST_URL ?? "http://localhost:3000";
const routes = [
  ["/", "Precision that"],
  ["/about", "Built for a higher standard."],
  ["/divisions", "Three divisions. One group."],
  ["/aviation-academy", "Royal Garud Aviation Academy"],
  ["/placement-cell", "Royal Garud Placement Cell"],
  ["/aviation-solutions", "Royal Garud Aviation Solutions"],
  ["/courses", "Prepare for a career in aviation."],
  ["/careers", "Take your next step in aviation."],
  ["/partnerships", "Build aviation capability together."],
  ["/contact", "Student enquiry"],
  ["/contact?type=job-seeker", "Job seeker enquiry"],
  ["/contact?type=employer", "Employer enquiry"],
  ["/contact?type=institution", "Institutional enquiry"],
  ["/privacy", "Privacy on this site"],
  ["/terms", "Terms of website use"],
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
