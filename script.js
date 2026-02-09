<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<title>8085 Web Simulator</title>
<style>
  /* ======== Global Styles ======== */
  body {
    margin: 0;
    font-family: Poppins, Inter, Segoe UI, Roboto, Arial;
    background: linear-gradient(180deg, #061021, #071828);
    color: #e6eef6;
  }

  /* ======== Welcome Page ======== */
  #welcome {
    height: 100vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
    background: linear-gradient(135deg, #0b1229, #09203f);
  }

  #welcome h1 {
    font-size: 2.2em;
    margin-bottom: 10px;
    color: #60a5fa;
  }

  #welcome p {
    color: #cbd5e1;
    margin-bottom: 20px;
    max-width: 500px;
    line-height: 1.5;
  }

  #welcome button {
    background: #60a5fa;
    border: none;
    padding: 12px 28px;
    border-radius: 10px;
    font-size: 1rem;
    cursor: pointer;
    color: #fff;
    box-shadow: 0 4px 12px rgba(96,165,250,0.4);
    transition: all 0.3s;
  }

  #welcome button:hover {
    background: #3b82f6;
    transform: translateY(-2px);
  }

  /* ======== Simulator Section ======== */
  #simulator {
    display: none;
    padding: 14px;
  }

  :root {
    --bg: #071022;
    --panel: #0b1724;
    --accent: #60a5fa;
    --muted: #94a3b8;
  }

  header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  h1 {
    margin: 0;
    font-size: 18px;
  }

  .wrap {
    display: grid;
    grid-template-columns: 420px 1fr;
    gap: 14px;
    margin-top: 12px;
  }

  .panel {
    background: var(--panel);
    padding: 12px;
    border-radius: 10px;
    box-shadow: 0 8px 24px rgba(2,6,23,.6);
  }

  textarea {
    width: 100%;
    height: 220px;
    background: transparent;
    border: 1px dashed rgba(255,255,255,.04);
    color: inherit;
    padding: 8px;
    border-radius: 8px;
    font-family: monospace;
    font-size: 13px;
    resize: vertical;
  }

  .controls {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
    margin-top: 8px;
  }

  button {
    background: transparent;
    border: 1px solid rgba(255,255,255,.06);
    padding: 8px 10px;
    border-radius: 8px;
    color: var(--accent);
    cursor: pointer;
  }

  .small { font-size: 12px; color: var(--muted); }

  #console {
    height: 140px;
    overflow: auto;
    padding: 8px;
    background: #031018;
    border-radius: 8px;
    font-family: monospace;
    font-size: 13px;
  }

  .regs {
    display: grid;
    grid-template-columns: repeat(5,1fr);
    gap: 6px;
    margin-top: 10px;
  }

  .reg {
    background: rgba(255,255,255,0.02);
    padding: 6px;
    border-radius: 6px;
    text-align: center;
    font-family: monospace;
  }

  footer {
    margin-top: 12px;
    color: var(--muted);
    font-size: 12px;
  }

  .highlight { background: linear-gradient(90deg, rgba(96,165,250,0.08), rgba(96,165,250,0.03)); border-left:3px solid var(--accent) }
  .break { background: linear-gradient(90deg, rgba(239,68,68,0.08), rgba(239,68,68,0.02)); border-left:3px solid #fb7185 }
</style>
</head>
<body>

<!-- ======================= WELCOME PAGE ======================= -->
<section id="welcome">
  <h1>Welcome to 8085 Web Simulator</h1>
  <p>
    Experience an interactive microprocessor simulation right in your browser.
    Learn, assemble, and execute 8085 assembly programs with a user-friendly interface.
  </p>
  <button onclick="startSimulator()">Start Simulator</button>
</section>

<!-- ======================= SIMULATOR PAGE ======================= -->
<section id="simulator">
  <!-- Insert your existing 8085 simulator HTML code here -->
  <!-- Just paste your full simulator code from <header> to the end -->
  <!-- Your simulator header and code remain exactly the same -->
  <!-- ↓↓↓ Just an example snippet below ↓↓↓ -->
  <header>
    <h1>8085 Simulator — Stack & I/O Extension</h1>
    <div class="small">Now supports: PUSH/POP, CALL/RET, INX/DCX, DAD, IN/OUT and SP register</div>
  </header>

  <!-- The rest of your long simulator interface stays here (no changes) -->
</section>

<script>
  function startSimulator() {
    document.getElementById("welcome").style.display = "none";
    document.getElementById("simulator").style.display = "block";
  }
</script>

<!-- Keep your simulator JavaScript here (no modification needed) -->
</body>
</html>
