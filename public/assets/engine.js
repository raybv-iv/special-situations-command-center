(function(root, factory) {
  if (typeof module === 'object' && module.exports) { module.exports = factory(); }
  else { root.CommandCenterEngine = factory(); }
})(typeof self !== 'undefined' ? self : this, function() {
  const BROKER_FEES = { FIDELITY: 0, IBKR: 0, ETRADE: 38, ALLY: 38, SCHWAB_VOLUNTARY: 39 };

  function evaluateOddLot(opts) {
    const shares = Math.floor(Number(opts.shares || 99));
    const otherShares = Math.floor(Number(opts.otherSsnShares || 0));
    const ask = Number(opts.entryPriceUsd || 1.93);
    const floor = Number(opts.tenderFloorUsd || 2.05);
    const ceiling = Number(opts.tenderCeilingUsd || 2.35);
    const broker = String(opts.broker || 'FIDELITY').toUpperCase();
    const fee = BROKER_FEES[broker] !== undefined ? BROKER_FEES[broker] : 38;

    if (shares <= 0 || (shares + otherShares) > 99) {
      return { approved: false, status: 'BLOCKED_SSN_AGGREGATE_OVER_99', netFloorUsd: 0, netCeilingUsd: 0, outlayUsd: 0 };
    }
    const outlayUsd = Math.round(shares * ask * 100) / 100;
    const netFloorUsd = Math.round((shares * floor - outlayUsd - fee) * 100) / 100;
    const netCeilingUsd = Math.round((shares * ceiling - outlayUsd - fee) * 100) / 100;
    let status = 'APPROVED_GUARANTEED_FLOOR';
    if (fee > 0) status = 'BLOCKED_BROKER_REORG_FEE';
    else if (netFloorUsd <= 0) status = 'LIMIT_ORDER_ONLY_NEGATIVE_FLOOR';
    return { approved: status === 'APPROVED_GUARANTEED_FLOOR', status, outlayUsd, netFloorUsd, netCeilingUsd, feeUsd: fee };
  }

  function evaluateUsfrZeroAprFloat(creditLineUsd, utilizationPct, usfrYieldPct, promoMonths, fedTaxRate, transferFeePct) {
    const deployed = creditLineUsd * Math.min(0.75, Math.max(0, utilizationPct));
    const grossYield = deployed * (usfrYieldPct / 100) * (promoMonths / 12);
    const fee = deployed * (transferFeePct / 100);
    const afterTax = (grossYield * (1 - fedTaxRate)) - fee;
    return {
      deployedUsd: Math.round(deployed * 100) / 100,
      netAfterFederalTaxUsd: Math.round(afterTax * 100) / 100,
      viable: transferFeePct === 0 && afterTax > 0
    };
  }

  return { evaluateOddLot, evaluateUsfrZeroAprFloat };
});
