const test = require('node:test');
const assert = require('node:assert/strict');
const { evaluateOddLot, evaluateUsfrZeroAprFloat } = require('../public/assets/engine.js');

test('SEER 99 shares @ $1.93 at Fidelity yields +$11.88 guaranteed floor and blocks SSN >99 split', () => {
  const ok = evaluateOddLot({ shares: 99, otherSsnShares: 0, entryPriceUsd: 1.93, tenderFloorUsd: 2.05, tenderCeilingUsd: 2.35, broker: 'FIDELITY' });
  assert.equal(ok.approved, true);
  assert.equal(ok.netFloorUsd, 11.88);
  assert.equal(ok.netCeilingUsd, 41.58);

  const split = evaluateOddLot({ shares: 99, otherSsnShares: 10, entryPriceUsd: 1.93, tenderFloorUsd: 2.05, tenderCeilingUsd: 2.35, broker: 'FIDELITY' });
  assert.equal(split.approved, false);
  assert.equal(split.status, 'BLOCKED_SSN_AGGREGATE_OVER_99');

  const etrade = evaluateOddLot({ shares: 99, otherSsnShares: 0, entryPriceUsd: 1.93, tenderFloorUsd: 2.05, tenderCeilingUsd: 2.35, broker: 'ETRADE' });
  assert.equal(etrade.approved, false);
});

test('0% APR purchase float into USFR rejects 3%-5% balance transfer fees', () => {
  assert.equal(evaluateUsfrZeroAprFloat(15000, 0.70, 4.45, 12, 0.24, 0.0).viable, true);
  assert.equal(evaluateUsfrZeroAprFloat(15000, 0.70, 4.45, 12, 0.24, 4.0).viable, false);
});
