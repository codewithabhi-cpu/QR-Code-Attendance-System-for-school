function toggleSidebar() {
    document.getElementById("sidebar").classList.toggle("active");
    document.getElementById("overlay").classList.toggle("active");
}

function closeSidebar() {
    document.getElementById("sidebar").classList.remove("active");
    document.getElementById("overlay").classList.remove("active");
}

function showSection(sectionId) {
    document.querySelectorAll(".section").forEach(section => {
        section.classList.remove("active");
    });

    document.getElementById(sectionId).classList.add("active");

    // Auto close sidebar on mobile
    closeSidebar();
}



function getFormData() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let number = document.getElementById("number").value;
    let message = document.getElementById("message").value;

    if (!name || !email || !number || !message) {
        alert("Please fill all fields!");
        return null;
    }

    let text = `Hello Abhishek,

Name: ${name}
Email: ${email}
Phone: ${number}
Message: ${message}`;

    return encodeURIComponent(text);
}

// function sendWhatsApp() {
//     let text = getFormData();
//     if (!text) return;

//     let phoneNumber = "918446012189";
//     window.open(`https://wa.me/${phoneNumber}?text=${text}`, "_blank");
// }

function sendWhatsApp() {
    let name = document.getElementById("name").value;
    let msg = document.getElementById("message").value;
    let phoneNumber = "918446012189";
    
    let text = `Name: ${name}%0AMessage: ${msg}`;
    window.open(`https://wa.me/${phoneNumber}?text=${text}`, "_blank");
}




// --- CONTACT FORM SMS LOGIC ---
async function sendSMS() {
    // 1. Get values from your HTML IDs
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const number = document.getElementById("number").value;
    const message = document.getElementById("message").value;

    // 2. Simple Validation
    if (!name || !email || !number || !message) {
        alert("Please fill out all contact fields before sending.");
        return;
    }

    // 3. UI Feedback (Optional but professional)
    const smsBtn = document.querySelector("button[onclick='sendSMS()']");
    const originalText = smsBtn.innerText;
    smsBtn.innerText = "Sending...";
    smsBtn.disabled = true;

    try {
        // 4. Send request to your Node.js server
        const response = await fetch('http://localhost:3000/send-sms', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                name: name,
                email: email,
                number: number,
                message: message
            })
        });

        const result = await response.json();

        if (response.ok && result.success) {
            alert("SMS Sent successfully to Abhishek!");
            document.getElementById("contactForm").reset(); // Clear form
        } else {
            alert("Error: " + (result.error || "Failed to send SMS"));
        }
    } catch (err) {
        console.error("Connection error:", err);
        alert("Could not connect to the SMS server. Make sure your Node.js backend is running on port 3000.");
    } finally {
        // Reset button state
        smsBtn.innerText = originalText;
        smsBtn.disabled = false;
    }
}

// --- KEEP YOUR EXISTING WHATSAPP FUNCTION ---

// ================= LOGIN SYSTEM =================

const authBox = document.getElementById("authBox");
const authOverlay = document.getElementById("authOverlay");
const logoutBtn = document.getElementById("logoutBtn");
const authUser = document.getElementById("authUser");
const authPass = document.getElementById("authPass");
const authMsg = document.getElementById("authMsg");

window.onload = () => {
    if (localStorage.getItem("loggedInUser")) {
        unlockSite();
    } else {
        lockSite();
    }
};

function lockSite() {
    document.body.classList.add("locked");
    authBox.style.display = "block";
    authOverlay.style.display = "block";
    logoutBtn.style.display = "none";
}

function unlockSite() {
    document.body.classList.remove("locked");
    authBox.style.display = "none";
    authOverlay.style.display = "none";
    logoutBtn.style.display = "inline-block";
}

// ===== LOGIN =====
function login() {

    const user = authUser.value.trim();
    const pass = authPass.value.trim();

    let users = JSON.parse(localStorage.getItem("users")) || [];

    const found = users.find(u => u.username === user && u.password === pass);

    if (!found) {
        authMsg.style.color = "red";
        authMsg.textContent = "Invalid username or password";
        return;
    }

    localStorage.setItem("loggedInUser", user);
    unlockSite();
}

// ===== REGISTER =====
function register() {

    const user = authUser.value.trim();
    const pass = authPass.value.trim();

    if (!user || !pass) {
        authMsg.style.color = "red";
        authMsg.textContent = "All fields required";
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    if (users.some(u => u.username === user)) {
        authMsg.style.color = "red";
        authMsg.textContent = "User already exists";
        return;
    }

    users.push({ username: user, password: pass });
    localStorage.setItem("users", JSON.stringify(users));

    authMsg.style.color = "green";
    authMsg.textContent = "Registered successfully. Now login.";
}

// ===== LOGOUT =====
function logout() {
    localStorage.removeItem("loggedInUser");
    lockSite();
}



// let qrCodeInstance = null;

// // 1. GENERATE QR CODE
// function generateQR() {
//     const name = document.getElementById('tName').value;
//     const roll = document.getElementById('tRoll').value;
//     const sClass = document.getElementById('tClass').value;

//     if (!name || !roll || !sClass) return alert("Fill all fields");

//     const container = document.getElementById('qrDisplayContainer');
//     const qrDiv = document.getElementById('qrcode');
    
//     qrDiv.innerHTML = ""; // Clear old QR
//     container.style.display = "block";

//     // Create a data string (JSON format is easiest to parse later)
//     const userData = JSON.stringify({ name, roll, sClass });

//     qrCodeInstance = new QRCode(qrDiv, {
//         text: userData,
//         width: 128,
//         height: 128
//     });
// }

// // 2. DOWNLOAD QR CODE
// function downloadQR() {
//     const img = document.querySelector('#qrcode img');
//     if (!img) return alert("Generate a QR first");
    
//     const link = document.createElement('a');
//     link.href = img.src;
//     link.download = 'student-attendance-qr.png';
//     link.click();
// }

// // 3. SCANNER LOGIC
// function onScanSuccess(decodedText) {
//     try {
//         const data = JSON.parse(decodedText);
//         addStudentToTable(data.name, data.roll, data.sClass);
//         // Optional: stop scanner after success
//         // html5QrcodeScanner.clear(); 
//     } catch (e) {
//         alert("Invalid QR Code Data");
//     }
// }

// function addStudentToTable(name, roll, sClass) {
//     const tableBody = document.getElementById('studentTableBody');
//     const row = document.createElement('tr');

//     const today = new Date().toLocaleDateString();

//     row.innerHTML = `
//         <td>${today}</td>
//         <td>${name}</td>
//         <td>${roll}</td>
//         <td>${sClass}</td>
//         <td><span style="color:green">Present</span></td>
//         <td><button onclick="this.parentElement.parentElement.remove()" style="background:red; color:white; border:none; cursor:pointer;">Delete</button></td>
//     `;
    
//     tableBody.appendChild(row);
// }

// // Initialize Scanner
// const html5QrcodeScanner = new Html5QrcodeScanner("reader", { fps: 10, qrbox: 250 });
// html5QrcodeScanner.render(onScanSuccess);


// Function to Generate QR
function generateQR() {
    const subject = document.getElementById('subjectInput').value;
    const className = document.getElementById('classInput').value; // New Class field
    const name = document.getElementById('nameInput').value;
    const roll = document.getElementById('rollInput').value;

    if(!subject || !className || !name || !roll) return alert("Please fill all details!");

    // Data packet now includes 'class'
    const data = JSON.stringify({ subject, className, name, roll });
    const qrContainer = document.getElementById("qrcode");
    qrContainer.innerHTML = ""; 
    
    new QRCode(qrContainer, { text: data, width: 200, height: 200 });
    document.getElementById('qrDisplayContainer').style.display = "block";

    // Update Download Link
    setTimeout(() => {
        const img = qrContainer.querySelector("img").src;
        document.getElementById("downloadQrBtn").onclick = () => {
            const link = document.createElement("a");
            link.href = img;
            link.download = `${name}_${className}_Attendance.png`;
            link.click();
        };
    }, 400);
}

// Fixed Scanner Initialization
document.getElementById('qrInputFile').addEventListener('change', e => {
    const file = e.target.files[0];
    if (!file) return;

    const html5QrCode = new Html5Qrcode("reader"); // Fixed ID Reference
    html5QrCode.scanFile(file, true)
        .then(decodedText => {
            const student = JSON.parse(decodedText);
            addEntryToTable(student);
        })
        .catch(err => alert("Could not find QR. Try a clearer image."));
});

// function addEntryToTable(data) {
//     const tableBody = document.querySelector("#attendanceTable tbody");
//     const row = tableBody.insertRow();
//     const date = new Date().toLocaleDateString();

//     row.innerHTML = `
//         <td>${date}</td>
//         <td><strong>${data.className}</strong></td>
//         <td>${data.subject}</td>
//         <td>${data.name}</td>
//         <td>${data.roll}</td>
//         <td><button class="delete-btn" onclick="this.closest('tr').remove()">Delete</button></td>
//     `;
// }

// Initialize the scanner object globally so we can access it across functions
let html5QrCode;

// Helper function to process the scanned data
// This function handles the result from BOTH camera and file upload
function handleScanSuccess(decodedText) {
    try {
        // FIX: This converts the raw code string into a readable object
        const studentData = JSON.parse(decodedText);

        // Now we send the clean data to your table function
        addEntryToTable(studentData);

        // Optional: Alert the user with a clean name, not the code
        alert("Success! Attendance marked for " + studentData.name);

        // Stop camera if it's running
        if (html5QrCode && html5QrCode.getState() === 2) { 
            stopLiveScan();
        }
    } catch (error) {
        // If the QR is just plain text and not our JSON format
        console.error("Scanning error:", error);
        alert("Error: This QR code is not in the correct attendance format.");
    }
}

// Your existing table function will now receive clean data
function addEntryToTable(data) {
    const tableBody = document.querySelector("#attendanceTable tbody");
    const row = tableBody.insertRow();
    const date = new Date().toLocaleDateString();

    row.innerHTML = `
        <td>${date}</td>
        <td><strong>${data.className || 'N/A'}</strong></td>
        <td>${data.subject || 'N/A'}</td>
        <td>${data.name}</td>
        <td>${data.roll}</td>
        <td><button class="delete-btn" onclick="this.closest('tr').remove()">Delete</button></td>
    `;
}

// METHOD 1: Scan from File
document.getElementById('qrInputFile').addEventListener('change', e => {
    const file = e.target.files[0];
    if (!file) return;

    if (!html5QrCode) html5QrCode = new Html5Qrcode("reader");

    html5QrCode.scanFile(file, true)
        .then(handleScanSuccess)
        .catch(err => alert("QR code not detected in this image."));
});

// METHOD 2: Live Camera Scan
function startLiveScan() {
    if (!html5QrCode) html5QrCode = new Html5Qrcode("reader");

    const config = { fps: 10, qrbox: { width: 250, height: 250 } };

    html5QrCode.start({ facingMode: "environment" }, config, handleScanSuccess)
        .then(() => {
            document.getElementById('startBtn').style.display = 'none';
            document.getElementById('stopBtn').style.display = 'inline-block';
        })
        .catch(err => alert("Camera error: " + err));
}

function stopLiveScan() {
    if (html5QrCode) {
        html5QrCode.stop().then(() => {
            document.getElementById('startBtn').style.display = 'inline-block';
            document.getElementById('stopBtn').style.display = 'none';
        });
    }
}

function exportTableToCSV(filename) {

    let csv = [];

    const rows = document.querySelectorAll("table tr");

    for (const row of rows) {

        const cols = row.querySelectorAll("td, th");

        const data = Array.from(cols).map(col => `"${col.innerText}"`).join(",");

        csv.push(data);

    }

    const csvFile = new Blob([csv.join("\n")], { type: "text/csv" });

    const downloadLink = document.createElement("a");

    downloadLink.download = filename;

    downloadLink.href = window.URL.createObjectURL(csvFile);

    downloadLink.click();

} 