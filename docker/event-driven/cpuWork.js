function cpuWork(units) {
  let sum = 0;
  for (let i = 0; i < units; i++) {
    sum += Math.sqrt(i % 1000);
  }
  return sum;
}

module.exports = cpuWork;
