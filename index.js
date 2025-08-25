const express = require('express');
const { createClient } = require('redis');

const app = express();

// Redis-Client erstellen (neue API)
const client = createClient({
  url: 'redis://redis:6379'   // "redis" ist der Service-Name aus docker-compose.yml
});

client.on('error', (err) => console.error('Redis-Fehler:', err));

// Verbindung aufbauen
(async () => {
  await client.connect();
  await client.set('visits', 0);  // Initialwert setzen
})();

app.get('/', async (req, res) => {
  const visits = await client.get('visits');
  res.send(`<h1>Anzahl der Besuche: ${visits}</h1><p>Lade die Seite neu, um den Zähler zu erhöhen.</p>`);
  await client.set('visits', parseInt(visits) + 1);
});

app.listen(8080, () => {
  console.log('Besucherzähler-App lauscht auf Port 8080');
});
