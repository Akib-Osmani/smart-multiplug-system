// Pretends to be the ESP32, so the dashboard can be tried without any hardware.
// Usage: start the server, then run  node simulate-device.js
// The readings are made up. The server counts every reading as one minute of use,
// so the totals grow faster here than they would on the real device.

const SERVER = process.env.SERVER_URL || 'http://localhost:3000';
const INTERVAL_MS = Number(process.env.INTERVAL_MS) || 2000;

// Demo appliances, in watts
const loads = { 1: { name: 'Lamp and fan', watts: 95 }, 2: { name: 'Electric kettle', watts: 1150 } };

const wobble = (value, percent) => value * (1 + (Math.random() - 0.5) * 2 * percent / 100);

async function tick() {
  const control = await (await fetch(`${SERVER}/api/control`)).json();
  for (const port of [1, 2]) {
    const on = control[`relay${port}`] === 'ON';
    const voltage = wobble(228, 1);
    const power = on ? wobble(loads[port].watts, 3) : 0;
    await fetch(`${SERVER}/api/data`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        port,
        voltage: Number(voltage.toFixed(1)),
        current: Number((power / voltage).toFixed(2)),
        power: Math.round(power)
      })
    });
    console.log(`Port ${port} (${loads[port].name}): ${on ? Math.round(power) + ' W' : 'off'}`);
  }
}

async function loop() {
  try { await tick(); } catch (err) { console.error('Server not reachable:', err.message); }
  setTimeout(loop, INTERVAL_MS);
}
loop();
