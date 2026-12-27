const assert = require('node:assert/strict');
const {transient} = require('./model');
for (const a of [0,1]) for(const b of [0,1]) {
  for (const [gate,expected] of Object.entries({INV:!a,NAND:!(a&&b),NOR:!(a||b)})) {
    const r = transient(gate,a,b,20);
    assert.equal(r.y,Number(expected));
    assert.equal(r.voltage(0),1-r.y);
    assert(Math.abs(r.voltage(r.tau*Math.LN2)-0.5)<1e-10);
    assert(Math.abs(r.voltage(20*r.tau)-r.y)<1e-7);
    assert.equal(transient(gate,a,b,40).tau,2*r.tau);
  }
}
assert.equal(transient('NAND',1,1,10).resistance,2);
assert.equal(transient('NOR',1,1,10).resistance,0.5);
console.log('PASS: truth tables, RC endpoints, half-voltage times, capacitance scaling and series/parallel paths');
