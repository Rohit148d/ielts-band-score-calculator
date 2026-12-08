function overallBand(scores) {
  if (!Array.isArray(scores) || scores.length !== 4 || scores.some(n => !Number.isFinite(n) || n < 0 || n > 9 || !Number.isInteger(n * 2))) throw new RangeError('Enter four band scores from 0 to 9 in half-band steps.');
  const average = scores.reduce((sum, n) => sum + n, 0) / 4;
  return { average, band: Math.round(average * 2) / 2 };
}
if (typeof module !== 'undefined') module.exports = { overallBand };
