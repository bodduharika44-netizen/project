function checkPassword() {
const p = document.getElementById("pwd").value;
let score = 0;
if (p.length >= 8) score += 30;
if (/[A-Z]/.test(p)) score += 20;
if (/[0-9]/.test(p)) score += 20;
if (/[^A-Za-z0-9]/.test(p)) score += 30;


const level = score >= 80 ? "Strong" : score >= 50 ? "Medium" : "Weak";
document.getElementById("pwdResult").innerText = `Password Strength: ${level}`;
saveScan("Password Scan", level);
}
const breached = ["123456","password","admin","qwerty","letmein"];


function checkPassword() {
const p = document.getElementById("pwd").value;
if (breached.includes(p.toLowerCase())) {
document.getElementById("pwdResult").innerHTML = "⚠️ Password found in data breaches!";
saveScan("Password Scan","Breached");
return;
}
// existing logic continues
}