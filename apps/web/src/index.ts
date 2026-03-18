import http from 'node:http';
import { formatDate, DEFAULT_CONFIG } from '@monorepo-test/shared';
import { renderButton, renderHeading, renderBadge } from '@monorepo-test/ui';

const PORT = 3000;

const server = http.createServer((_req, res) => {
  const html = `
<!DOCTYPE html>
<html>
<head><title>${DEFAULT_CONFIG.appName}</title></head>
<body>
  ${renderHeading('Welcome to Monorepo Test')}
  <p>Today is ${formatDate(new Date())}</p>
  ${renderBadge({ text: `v${DEFAULT_CONFIG.version}`, color: 'green' })}
  <div>
    ${renderButton({ label: 'get started', variant: 'primary' })}
    ${renderButton({ label: 'learn more', variant: 'secondary' })}
  </div>
</body>
</html>`;

  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end(html);
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
