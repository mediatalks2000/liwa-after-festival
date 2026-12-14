import test from 'node:test';
import assert from 'node:assert/strict';
import { products, makeEnquiry } from '../model.mjs';

const ok = { productId: 'gift', quantity: 2, producer: 'Demo' };

test('rejects unknown products, bad quantities and empty names', () => {
  for (const quantity of [0, 21, 1.1, 'bad']) assert.throws(() => makeEnquiry({ ...ok, quantity }));
  assert.throws(() => makeEnquiry({ ...ok, productId: 'unknown' }));
  for (const producer of ['', '  ', 'x'.repeat(81)]) assert.throws(() => makeEnquiry({ ...ok, producer }));
});

test('English draft names the product and says it is not an order', () => {
  const draft = makeEnquiry(ok);
  assert.match(draft, /2 × Date gift box/);
  assert.match(draft, /NOT SENT/);
  assert.match(draft, /not a purchase order/);
});

test('Arabic draft works for every product and says it was not sent', () => {
  for (const p of products) {
    const draft = makeEnquiry({ ...ok, productId: p.id, language: 'ar' });
    assert.ok(draft.includes(p.ar));
    assert.match(draft, /لم تُرسل/);
  }
});

test('area and date are added only when given', () => {
  assert.doesNotMatch(makeEnquiry(ok), /My area|Wanted on/);
  const draft = makeEnquiry({ ...ok, area: ' Madinat Zayed ', date: '2026-12-20', language: 'ar' });
  assert.match(draft, /منطقتي: Madinat Zayed\./);
  assert.match(draft, /أحتاجه بتاريخ: 2026-12-20\./);
});
