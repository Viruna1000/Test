const express = require('express');
const app = express();

// Render එකෙන් දෙන PORT එක හෝ 3000 පාවිච්චි කරනවා
const PORT = process.env.PORT || 3000;

app.use(express.json());

// 1. ලස්සන UI එක පෙන්වන Main Route එක
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Render Test Dashboard</title>
      <style>
        * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Segoe UI', sans-serif; }
        body {
          background: linear-gradient(135deg, #0f172a, #1e293b);
          color: #f8fafc;
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
        }
        .card {
          background: rgba(30, 41, 59, 0.8);
          border: 1px solid #334155;
          border-radius: 16px;
          padding: 30px;
          max-width: 450px;
          width: 100%;
          box-shadow: 0 10px 25px rgba(0,0,0,0.5);
          text-align: center;
        }
        .badge {
          background: #10b981;
          color: #022c22;
          padding: 5px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: bold;
          display: inline-block;
          margin-bottom: 15px;
        }
        h1 { font-size: 24px; margin-bottom: 10px; color: #38bdf8; }
        p { color: #94a3b8; font-size: 14px; margin-bottom: 25px; }
        .btn {
          background: #3b82f6;
          color: white;
          border: none;
          padding: 12px 24px;
          border-radius: 8px;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
          transition: 0.2s;
          width: 100%;
        }
        .btn:hover { background: #2563eb; }
        .result-box {
          margin-top: 20px;
          background: #0f172a;
          padding: 15px;
          border-radius: 8px;
          border: 1px solid #1e293b;
          text-align: left;
          font-family: monospace;
          font-size: 13px;
          color: #a7f3d0;
          min-height: 80px;
        }
      </style>
    </head>
    <body>
      <div class="card">
        <span class="badge">● SERVER ONLINE</span>
        <h1>Render Web Service</h1>
        <p>ඔයාගේ පළවෙනි Node.js App එක Render Free Plan එකේ සාර්ථකව වැඩ!</p>
        
        <button class="btn" onclick="testApi()">Test API Endpoint</button>
        
        <div class="result-box" id="output">
          Button එක click කරලා Server එකෙන් data ගන්න...
        </div>
      </div>

      <script>
        async function testApi() {
          const output = document.getElementById('output');
          output.innerText = 'Loading data from server...';
          try {
            const res = await fetch('/api/status');
            const data = await res.json();
            output.innerText = JSON.stringify(data, null, 2);
          } catch (err) {
            output.innerText = 'Error: ' + err.message;
          }
        }
      </script>
    </body>
    </html>
  `);
});

// 2. Backend එකෙන් JSON Data දෙන API Route එක
app.get('/api/status', (req, res) => {
  res.json({
    status: "Success",
    message: "Hello from Render Backend!",
    serverTime: new Date().toLocaleTimeString(),
    uptimeSeconds: Math.floor(process.uptime()),
    platform: process.platform
  });
});

app.listen(PORT, () => {
  console.log(\`Server is running on port \${PORT}\`);
});
