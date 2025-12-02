// Access Control page functionality

let currentUnitId = null;

document.addEventListener('DOMContentLoaded', async () => {
    if (!await requireAuth()) return;

    // Get unit ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    currentUnitId = urlParams.get('unit');

    if (currentUnitId) {
        document.getElementById('unitSelect').value = currentUnitId;
        await loadUnitAccess();
    }

    setupEventListeners();
});

function setupEventListeners() {
    document.getElementById('unitSelect').addEventListener('change', async function() {
        currentUnitId = this.value;
        if (currentUnitId) {
            document.getElementById('accessControlContent').style.display = 'block';
            await loadUnitAccess();
        } else {
            document.getElementById('accessControlContent').style.display = 'none';
        }
    });

    document.getElementById('unlockBtn').addEventListener('click', unlockUnit);
    document.getElementById('shareAccessBtn').addEventListener('click', () => {
        document.getElementById('shareAccessModal').style.display = 'block';
        document.getElementById('shareUnitId').textContent = currentUnitId;
    });

    document.querySelector('#shareAccessModal .close').addEventListener('click', () => {
        document.getElementById('shareAccessModal').style.display = 'none';
    });

    document.querySelector('input[name="accessType"]').addEventListener('change', function() {
        const temporaryDates = document.getElementById('temporaryDates');
        temporaryDates.style.display = this.value === 'temporary' ? 'block' : 'none';
    });

    document.getElementById('shareAccessForm').addEventListener('submit', shareAccess);
    document.getElementById('saveNotifications').addEventListener('click', saveNotificationSettings);
}

async function loadUnitAccess() {
    try {
        const access = await getUnitAccess(currentUnitId);
        
        // Update last opened
        document.getElementById('lastOpened').textContent = access.lastOpened || 'Never';
        
        // Load shared access
        await loadSharedAccess();
    } catch (error) {
        console.error('Error loading unit access:', error);
    }
}

async function loadSharedAccess() {
    try {
        const access = await getUnitAccess(currentUnitId);
        const sharedList = document.getElementById('sharedAccessList');
        
        if (!access.sharedUsers || access.sharedUsers.length === 0) {
            sharedList.innerHTML = '<p>No shared access granted.</p>';
            return;
        }

        sharedList.innerHTML = access.sharedUsers.map(user => `
            <div class="shared-access-card">
                <div>
                    <strong>${user.name}</strong>
                    <p>${user.email}</p>
                    <p>Access: ${user.accessType === 'permanent' ? 'Permanent' : `${user.startDate} - ${user.endDate}`}</p>
                </div>
                <button class="btn btn-secondary" onclick="revokeAccess('${user.id}')">Revoke Access</button>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error loading shared access:', error);
    }
}

async function unlockUnit() {
    try {
        await unlockUnit(currentUnitId);
        alert('Unit unlocked successfully!');
        
        // Update last opened time
        document.getElementById('lastOpened').textContent = new Date().toLocaleString();
    } catch (error) {
        alert('Error unlocking unit: ' + error.message);
    }
}

async function shareAccess(e) {
    e.preventDefault();
    
    const email = document.getElementById('shareEmail').value;
    const accessType = document.querySelector('input[name="accessType"]:checked').value;
    const startDate = document.getElementById('shareStartDate').value;
    const endDate = document.getElementById('shareEndDate').value;

    try {
        await shareAccess(currentUnitId, {
            email: email,
            accessType: accessType,
            startDate: accessType === 'temporary' ? startDate : null,
            endDate: accessType === 'temporary' ? endDate : null
        });

        alert('Access shared successfully!');
        document.getElementById('shareAccessModal').style.display = 'none';
        document.getElementById('shareAccessForm').reset();
        await loadSharedAccess();
    } catch (error) {
        alert('Error sharing access: ' + error.message);
    }
}

async function revokeAccess(userId) {
    if (confirm('Are you sure you want to revoke this access?')) {
        try {
            await revokeAccess(currentUnitId, userId);
            alert('Access revoked successfully!');
            await loadSharedAccess();
        } catch (error) {
            alert('Error revoking access: ' + error.message);
        }
    }
}

async function saveNotificationSettings() {
    const notifyOpen = document.getElementById('notifyOpen').checked;
    const notifyShare = document.getElementById('notifyShare').checked;
    
    // Save notification settings (would call API)
    alert('Notification settings saved!');
}




