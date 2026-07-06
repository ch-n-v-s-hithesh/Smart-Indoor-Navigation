const API_BASE = "http://127.0.0.1:5000";

const loginForm = document.getElementById("loginForm");
const loginView = document.getElementById("loginView");
const dashboardView = document.getElementById("dashboardView");
const toastEl = document.getElementById("toast");
const navBtns = document.querySelectorAll(".nav-btn");
const panels = document.querySelectorAll(".panel");
const saveBtns = document.querySelectorAll(".save-config-btn");

let globalConfig = null; // Store entire config object from backend

// Utility: Toast Notifier
function showToast(message, type = "success") {
    toastEl.textContent = message;
    toastEl.className = `toast toast-${type} show`;
    setTimeout(() => { toastEl.classList.remove("show"); }, 3000);
}

// Session Check on Load
document.addEventListener("DOMContentLoaded", () => {
    const token = sessionStorage.getItem("adminToken");
    if (token) {
        showDashboard();
    }
});

// Auth Login
loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const btn = document.getElementById("loginBtn");
    
    btn.disabled = true; btn.textContent = "Logging in...";
    
    try {
        const res = await fetch(`${API_BASE}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });
        
        if (res.ok) {
            const data = await res.json();
            sessionStorage.setItem("adminToken", data.token);
            showToast("Login Successful", "success");
            showDashboard();
        } else {
            showToast("Invalid credentials", "error");
        }
    } catch(err) {
        // OFFLINE FALLBACK
        const offlineCreds = JSON.parse(localStorage.getItem("ACEE_CREDS") || '{"adminUser":"hithesh", "adminPass":"1234"}');
        if (username === offlineCreds.adminUser && password === offlineCreds.adminPass) {
            sessionStorage.setItem("adminToken", "offline-token");
            showToast("Login Successful (Offline Mode)", "success");
            showDashboard();
        } else {
            showToast("Invalid credentials", "error");
            console.error("Login Error:", err);
        }
    } finally {
        btn.disabled = false; btn.textContent = "Sign In";
    }
});

// Logout
document.getElementById("logoutBtn").addEventListener("click", () => {
    sessionStorage.removeItem("adminToken");
    window.location.reload();
});

// Dashboard Init
async function showDashboard() {
    loginView.classList.add("hidden");
    dashboardView.classList.remove("hidden");
    await fetchConfig();
}

// Fetch Global Config
async function fetchConfig() {
    try {
        // Bypass cache so admin always edits the latest settings
        const res = await fetch(`${API_BASE}/config?_t=${Date.now()}`);
        if(res.ok) {
            globalConfig = await res.json();
            if(!globalConfig.floors) globalConfig.floors = {};
            if(!globalConfig.event) globalConfig.event = {};
            populateData(globalConfig);
        }
    } catch(err) {
        // OFFLINE FALLBACK
        const localCfg = localStorage.getItem("ACEE_CONFIG");
        if (localCfg) {
             globalConfig = JSON.parse(localCfg);
        } else {
             // Defaults if totally blank
             globalConfig = { floors: { "ECE": {floorName: "1st", prefix: "10"} }, event: {} }; 
        }
        if(!globalConfig.floors) globalConfig.floors = {};
        if(!globalConfig.event) globalConfig.event = {};
        populateData(globalConfig);
    }
}

// Populate UI form inputs
function populateData(cfg) {
    // Rooms
    document.getElementById("labSuffixStart").value = cfg.labSuffixStart || "";
    document.getElementById("labSuffixEnd").value = cfg.labSuffixEnd || "";
    document.getElementById("staffSuffixStart").value = cfg.staffSuffixStart || "";
    document.getElementById("staffSuffixEnd").value = cfg.staffSuffixEnd || "";
    
    // Floors
    const floorContainer = document.getElementById("floorContainer");
    floorContainer.innerHTML = "";
    Object.keys(cfg.floors).forEach(dept => {
        const d = cfg.floors[dept];
        floorContainer.insertAdjacentHTML('beforeend', `
            <div class="floor-row" data-dept="${dept}">
                <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid rgba(255,255,255,0.1); margin-bottom: 1rem; padding-bottom: 0.5rem;">
                    <h4 class="floor-row-title" style="border:none; margin:0; padding:0;">${dept}</h4>
                    <button type="button" class="btn danger-btn-outline delete-dept-btn" style="padding: 0.3rem 0.8rem; font-size: 0.8rem;">Delete</button>
                </div>
                <div class="floor-row-grid">
                    <div class="form-group">
                        <label>Student/Lab Floor</label>
                        <input type="text" class="dept-floor-name" value="${d.floorName || ''}">
                    </div>
                    <div class="form-group">
                        <label>Room Prefix</label>
                        <input type="text" class="dept-prefix" value="${d.prefix || ''}">
                    </div>
                    <div class="form-group">
                        <label>Student Start Suffix</label>
                        <input type="text" class="dept-student-start" value="${d.studentStartSuffix || ''}" placeholder="e.g. 2">
                    </div>
                    <div class="form-group">
                        <label>Student End Suffix</label>
                        <input type="text" class="dept-student-end" value="${d.studentEndSuffix || ''}" placeholder="e.g. 4">
                    </div>
                    <div class="form-group">
                        <label>HOD Block</label>
                        <input type="text" class="dept-hod-block" value="${d.hodBlock || ''}" placeholder="e.g. B">
                    </div>
                    <div class="form-group">
                        <label>HOD Floor</label>
                        <input type="text" class="dept-hod-floor" value="${d.hodFloor || ''}" placeholder="e.g. 2nd">
                    </div>
                    <div class="form-group">
                        <label>HOD Room</label>
                        <input type="text" class="dept-hod-room" value="${d.hodRoom || ''}" placeholder="e.g. 201">
                    </div>
                </div>
            </div>
        `);
    });

    // Poster
    const ev = cfg.event || {};
    document.getElementById("eventActive").checked = String(ev.active) === "true";
    document.getElementById("eventTitle").value = ev.title || "";
    document.getElementById("eventDesc").value = ev.description || "";
    document.getElementById("eventImg").value = ev.imageUrl || "";
    document.getElementById("eventExpiry").value = ev.expiresAt || "";
    
    updateLivePreview();
}

    // Attach delete listeners
    document.querySelectorAll(".delete-dept-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.target.closest(".floor-row").remove();
        });
    });


// Add New Department
document.getElementById("addDeptBtn").addEventListener("click", () => {
    const deptName = prompt("Enter new department/branch code (e.g. MECH, IT):");
    if (!deptName || deptName.trim() === "") return;
    const upperDept = deptName.trim().toUpperCase();
    
    if (document.querySelector(`.floor-row[data-dept="${upperDept}"]`)) {
        showToast("Department already exists", "error");
        return;
    }
    
    const d = { floorName: "Ground", prefix: "00", studentStartSuffix: "2", studentEndSuffix: "4", hodBlock: "B", hodFloor: "Ground", hodRoom: "001" };
    const floorContainer = document.getElementById("floorContainer");
    
    floorContainer.insertAdjacentHTML('beforeend', `
        <div class="floor-row" data-dept="${upperDept}">
            <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid rgba(255,255,255,0.1); margin-bottom: 1rem; padding-bottom: 0.5rem;">
                <h4 class="floor-row-title" style="border:none; margin:0; padding:0;">${upperDept}</h4>
                <button type="button" class="btn danger-btn-outline delete-dept-btn" style="padding: 0.3rem 0.8rem; font-size: 0.8rem;">Delete</button>
            </div>
            <div class="floor-row-grid">
                <div class="form-group"><label>Student/Lab Floor</label><input type="text" class="dept-floor-name" value="${d.floorName}"></div>
                <div class="form-group"><label>Room Prefix</label><input type="text" class="dept-prefix" value="${d.prefix}"></div>
                <div class="form-group"><label>Student Start Suffix</label><input type="text" class="dept-student-start" value="${d.studentStartSuffix}" placeholder="e.g. 2"></div>
                <div class="form-group"><label>Student End Suffix</label><input type="text" class="dept-student-end" value="${d.studentEndSuffix}" placeholder="e.g. 4"></div>
                <div class="form-group"><label>HOD Block</label><input type="text" class="dept-hod-block" value="${d.hodBlock}" placeholder="e.g. B"></div>
                <div class="form-group"><label>HOD Floor</label><input type="text" class="dept-hod-floor" value="${d.hodFloor}" placeholder="e.g. 2nd"></div>
                <div class="form-group"><label>HOD Room</label><input type="text" class="dept-hod-room" value="${d.hodRoom}" placeholder="e.g. 201"></div>
            </div>
        </div>
    `);
    
    const newRow = floorContainer.lastElementChild;
    newRow.querySelector(".delete-dept-btn").addEventListener("click", (e) => {
        e.target.closest(".floor-row").remove();
    });
});

// Switch Tabs
navBtns.forEach(btn => {
    btn.addEventListener("click", (e) => {
        navBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        
        panels.forEach(p => p.classList.add("hidden"));
        const target = btn.getAttribute("data-target");
        document.getElementById(target).classList.remove("hidden");
    });
});

// File upload to Base64 logic for event poster
document.getElementById("eventImgFile").addEventListener("change", function(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(event) {
        const img = new Image();
        img.onload = function() {
            const canvas = document.createElement("canvas");
            const MAX_WIDTH = 1000;
            let width = img.width;
            let height = img.height;
            
            if (width > MAX_WIDTH) {
                height = Math.round((height * MAX_WIDTH) / width);
                width = MAX_WIDTH;
            }
            
            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext("2d");
            ctx.drawImage(img, 0, 0, width, height);
            
            // Compress to base64 jpeg at 80% quality
            const compressedBase64 = canvas.toDataURL("image/jpeg", 0.8);
            document.getElementById("eventImg").value = compressedBase64;
            updateLivePreview();
        };
        img.src = event.target.result;
    };
    reader.readAsDataURL(file);
});

// Delete Poster button
document.getElementById("deletePosterBtn").addEventListener("click", () => {
    document.getElementById("eventActive").checked = false;
    document.getElementById("eventTitle").value = "";
    document.getElementById("eventDesc").value = "";
    document.getElementById("eventImg").value = "";
    document.getElementById("eventImgFile").value = "";
    document.getElementById("eventExpiry").value = "";
    updateLivePreview();
    document.querySelector("#posterPanel .save-config-btn").click(); // Auto-save the deletion
});

// Live Preview Events
['eventActive', 'eventTitle', 'eventDesc', 'eventImg'].forEach(id => {
    document.getElementById(id).addEventListener("input", updateLivePreview);
    document.getElementById(id).addEventListener("change", updateLivePreview);
});

function updateLivePreview() {
    const isActive = document.getElementById("eventActive").checked;
    const title = document.getElementById("eventTitle").value;
    const desc = document.getElementById("eventDesc").value;
    const img = document.getElementById("eventImg").value;
    
    document.getElementById("prevTitle").textContent = title || "No Title";
    document.getElementById("prevDesc").textContent = desc || "No description.";
    document.getElementById("prevImg").src = img || "https://via.placeholder.com/400x200?text=No+Image";
    
    if(isActive) {
        document.getElementById("prevInactive").classList.add("hidden");
    } else {
        document.getElementById("prevInactive").classList.remove("hidden");
    }
}

// Master Save Function
saveBtns.forEach(btn => {
    btn.addEventListener("click", async () => {
        if(!globalConfig) return;
        
        btn.disabled = true;
        const ogText = btn.textContent;
        btn.textContent = "Saving...";
        
        // Harvest Data
        globalConfig.labSuffixStart = document.getElementById("labSuffixStart").value;
        globalConfig.labSuffixEnd = document.getElementById("labSuffixEnd").value;
        globalConfig.staffSuffixStart = document.getElementById("staffSuffixStart").value;
        globalConfig.staffSuffixEnd = document.getElementById("staffSuffixEnd").value;
        
        // Harvest Floors
        globalConfig.floors = {}; // Clear old data to respect deleted rows
        document.querySelectorAll(".floor-row").forEach(row => {
            const dept = row.getAttribute("data-dept");
            globalConfig.floors[dept] = {
                floorName: row.querySelector(".dept-floor-name").value,
                prefix: row.querySelector(".dept-prefix").value,
                studentStartSuffix: row.querySelector(".dept-student-start").value,
                studentEndSuffix: row.querySelector(".dept-student-end").value,
                hodBlock: row.querySelector(".dept-hod-block").value,
                hodFloor: row.querySelector(".dept-hod-floor").value,
                hodRoom: row.querySelector(".dept-hod-room").value
            };
        });
        
        // Harvest Poster
        globalConfig.event = {
            active: document.getElementById("eventActive").checked,
            title: document.getElementById("eventTitle").value,
            description: document.getElementById("eventDesc").value,
            imageUrl: document.getElementById("eventImg").value,
            expiresAt: document.getElementById("eventExpiry").value
        };
        
        try {
            const res = await fetch(`${API_BASE}/config`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(globalConfig)
            });
            
            if(res.ok) {
                showToast("Configuration saved globally!");
            } else if (res.status === 413) {
                showToast("Error: Image too large! Please restart your backend server.", "error");
            } else {
                showToast("Failed to save config", "error");
            }
        } catch(err) {
            // OFFLINE FALLBACK
            localStorage.setItem("ACEE_CONFIG", JSON.stringify(globalConfig));
            showToast("Offline Configuration Saved!");
        } finally {
            btn.textContent = ogText;
            btn.disabled = false;
        }
    });
});

// Change Credentials
document.getElementById("credsForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    
    const newUsername = document.getElementById("newUsername").value;
    const newPassword = document.getElementById("newPassword").value;
    const btn = e.target.querySelector("button");
    
    btn.disabled = true; btn.textContent = "Updating...";
    
    try {
        const res = await fetch(`${API_BASE}/credentials`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ newUsername, newPassword })
        });
        
        if (res.ok) {
            showToast("Credentials updated! Logging out to apply changes...", "success");
            document.getElementById("credsForm").reset();
            
            setTimeout(() => {
                sessionStorage.removeItem("adminToken");
                window.location.reload();
            }, 2000);
        } else {
            showToast("Backend rejected update", "error");
        }
    } catch(err) {
        // OFFLINE FALLBACK
        localStorage.setItem("ACEE_CREDS", JSON.stringify({ adminUser: newUsername, adminPass: newPassword }));
        showToast("Credentials updated (Offline)! Logging out...", "success");
        document.getElementById("credsForm").reset();
        
        setTimeout(() => {
            sessionStorage.removeItem("adminToken");
            window.location.reload();
        }, 2000);
    } finally {
        btn.disabled = false; btn.textContent = "Update Credentials";
    }
});
