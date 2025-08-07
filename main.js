// Basic BOCODE attendance UI mock
document.getElementById("root").innerHTML = `
  <h2>BOCODE Attendance</h2>
  <input type='password' placeholder='Enter PIN' id='pinInput' />
  <button onclick='checkLogin()'>Login</button>
  <div id='log'></div>
`;

function checkLogin() {
  const pin = document.getElementById('pinInput').value;
  const staff = {
    "0502": "Hari",
    "8686": "Sanooj",
    "6118": "Ashanth",
    "7902": "Admin"
  };
  const name = staff[pin] || null;
  if (name) {
    const now = new Date().toLocaleString();
    document.getElementById('log').innerHTML = `<p>Welcome, ${name}!</p><p>Checked in at ${now}</p>`;
  } else {
    alert('Invalid PIN');
  }
}