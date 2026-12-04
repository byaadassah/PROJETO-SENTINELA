const test = require('node:test');
const assert = require('node:assert/strict');
const net = require('node:net');

const { startServer } = require('./server');

test('startServer listens on the requested port', async () => {
  const reservation = net.createServer();
  await new Promise(resolve => reservation.listen(0, '127.0.0.1', resolve));
  const port = reservation.address().port;
  await new Promise((resolve, reject) => reservation.close(err => err ? reject(err) : resolve()));

  const server = await startServer(port);

  try {
    assert.equal(server.address().port, port);
    const response = await fetch(`http://127.0.0.1:${port}/health`);
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), {
      ok: true,
      mensagem: 'API funcionando'
    });
  } finally {
    await new Promise((resolve, reject) => server.close(err => err ? reject(err) : resolve()));
  }
});
