function getPromise(number) {
  if (number < 0) {
    return Promise.reject(number);
  }

  return Promise.resolve(number);
}

function getPromiseResult(source) {
  return source.then(
    () => 'success',
    () => 'fail'
  );
}

function getFirstResolvedPromiseResult(promises) {
  return Promise.any(promises);
}

function getFirstPromiseResult(promises) {
  return Promise.race(promises);
}

function getAllOrNothing(promises) {
  return Promise.all(promises);
}

async function getAllResult(promises) {
  const results = await Promise.allSettled(promises);
  return results.map((result) =>
    result.status === 'fulfilled' ? result.value : null
  );
}

function queuePromises(promises) {
  const initial = new Promise((resolve) => {
    resolve('');
  });

  return promises.reduce(
    (chain, promise) =>
      chain.then((text) => promise.then((value) => text + String(value))),
    initial
  );
}

module.exports = {
  getPromise,
  getPromiseResult,
  getFirstResolvedPromiseResult,
  getFirstPromiseResult,
  getAllOrNothing,
  getAllResult,
  queuePromises,
};
