// Week 18: creates fictional permits in every workflow state, for the demo and the screenshots:
// issued, revision requested (with a note), rejected (with a reason), pending approval, under review,
// and one issued permit whose "permit issued" notification goes to an undeliverable address.
//
//   API_BASE=https://localhost:8443/api NODE_EXTRA_CA_CERTS=certs/dev-ca.pem DEMO_PASSWORD=... node perf/demo-states.mjs
//
// Then run "php artisan notifications:dispatch" once so the admin's Needs attention tab has an item.
// The password is read from the environment and never printed.
const base = process.env.API_BASE ?? 'https://localhost:8443/api';
const pw = process.env.DEMO_PASSWORD;
const day = (n) => new Date(Date.now() + n * 86400000).toISOString().slice(0, 10);

async function call(method, path, token, body, extra = {}) {
  const res = await fetch(base + path, {
    method,
    headers: { Accept: 'application/json', 'Content-Type': 'application/json', ...(token ? { Authorization: 'Bearer ' + token } : {}), ...extra },
    body: body ? JSON.stringify(body) : undefined,
  });
  const json = await res.json().catch(() => null);
  if (res.status >= 400 && res.status !== 409) throw new Error(`${method} ${path} -> ${res.status} ${JSON.stringify(json)}`);
  return json;
}
const login = async (email) => (await call('POST', '/login', null, { email, password: pw })).data.token;

const req = await login('requester@permit.test');
const bounce = await login('bounce@invalid.test');
const reviewers = { 'Rita Reviewer': await login('reviewer1@permit.test'), 'Rey Reviewer': await login('reviewer2@permit.test') };
const approvers = { 'Alma Approver': await login('approver@permit.test'), 'Sol Senior': await login('senior@permit.test') };

async function submit(tok, typeId, purpose, location, start, details) {
  const p = (await call('POST', '/permits', tok, { permit_type_id: typeId, purpose, location, requested_start: day(start), ...(details ? { details } : {}) },
    { 'Idempotency-Key': 'shot-' + Math.random().toString(36).slice(2) })).data;
  return p;
}
const rv = (p) => reviewers[p.reviewer];
const ap = async (ref) => {
  for (const tok of Object.values(approvers)) if (((await call('GET', '/permits', tok)).data ?? []).some((x) => x.reference === ref)) return tok;
};

// 1. Issued (Facility Use)
const a = await submit(req, 1, 'Basketball clinic for the youth league', 'Barangay Covered Court', 3, 'Saturday 8:00 to 11:00, about 40 participants.');
await call('POST', `/permits/${a.reference}/endorse`, rv(a));
await call('POST', `/permits/${a.reference}/approve`, await ap(a.reference));
// 2. Revision requested with a note
const b = await submit(req, 1, 'Zumba session for senior citizens', 'Multi-purpose Hall', 6);
await call('POST', `/permits/${b.reference}/request-revision`, rv(b), { comment: 'Please give the exact start and end time, and the expected number of participants.' });
// 3. Rejected with a reason (Hot Work)
const c = await submit(req, 2, 'Welding repair of the community hall gate', 'Community Hall', 4);
await call('POST', `/permits/${c.reference}/endorse`, rv(c));
await call('POST', `/permits/${c.reference}/reject`, await ap(c.reference), { reason: 'Hot work near the hall is not allowed during the fiesta week. Please choose a date after the 30th.' });
// 4. Pending approval (Minor Construction)
const d = await submit(req, 3, 'Repair of the drainage cover near the plaza', 'Town Plaza', 10);
await call('POST', `/permits/${d.reference}/endorse`, rv(d));
// 5. Under review
const e = await submit(req, 1, 'Feeding program for day-care children', 'Day-care Center', 8);
// 6. Issued to the account with an undeliverable address: its "permit issued" notification will fail
const f = await submit(bounce, 1, 'Medical mission at the barangay hall', 'Barangay Hall', 5);
await call('POST', `/permits/${f.reference}/endorse`, rv(f));
await call('POST', `/permits/${f.reference}/approve`, await ap(f.reference));

console.log(JSON.stringify({ issued: a.reference, revision: b.reference, rejected: c.reference, pending: d.reference, review: e.reference, bounce: f.reference,
  reviewerOfReview: e.reviewer }));
