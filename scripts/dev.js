const { networkInterfaces } = require('os');
const { spawn } = require('child_process');
const path = require('path');

function getLocalIp() {
  const nets = networkInterfaces();
  for (const name of Object.keys(nets)) {
    for (const net of nets[name]) {
      const isIPv4 = net.family === 'IPv4' || net.family === 4;
      if (isIPv4 && !net.internal) {
        return net.address;
      }
    }
  }
  return 'localhost';
}

const localIp = getLocalIp();

// Force color output since stdout is piped
process.env.FORCE_COLOR = '3';

// Resolve next binary path directly to avoid shell spawning warnings
const nextBin = path.join(__dirname, '..', 'node_modules', 'next', 'dist', 'bin', 'next');

const devProcess = spawn('node', [nextBin, 'dev', '-H', '0.0.0.0'], {
  env: process.env
});

if (devProcess.stdin) {
  process.stdin.pipe(devProcess.stdin);
}

devProcess.stdout.on('data', (data) => {
  let str = data.toString();
  // Replace 0.0.0.0 with the resolved local IP address
  str = str.replace(/0\.0\.0\.0:(\d+)/g, `${localIp}:$1`);
  process.stdout.write(str);
});

devProcess.stderr.on('data', (data) => {
  let str = data.toString();
  str = str.replace(/0\.0\.0\.0:(\d+)/g, `${localIp}:$1`);
  process.stderr.write(str);
});

devProcess.on('close', (code) => {
  process.exit(code);
});
