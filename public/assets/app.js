document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('evalBtn');
  if (!btn || typeof CommandCenterEngine === 'undefined') return;
  const run = () => {
    const odd = CommandCenterEngine.evaluateOddLot({
      shares: document.getElementById('shQty').value,
      otherSsnShares: document.getElementById('otherQty').value,
      entryPriceUsd: document.getElementById('askPx').value,
      tenderFloorUsd: document.getElementById('floorPx').value,
      tenderCeilingUsd: document.getElementById('ceilPx').value,
      broker: document.getElementById('brokerSel').value
    });
    document.getElementById('oddStatus').textContent = odd.status;
    document.getElementById('oddOutlay').textContent = '$' + odd.outlayUsd.toFixed(2);
    document.getElementById('oddFloor').textContent = '$' + odd.netFloorUsd.toFixed(2);
    document.getElementById('oddCeil').textContent = '$' + odd.netCeilingUsd.toFixed(2);
  };
  btn.addEventListener('click', run);
  run();
});
