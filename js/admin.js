// Admin page functionality

let currentFacilityId = null;
let currentStatus = 'all';

document.addEventListener('DOMContentLoaded', async () => {
    if (!await requireAuth()) return;

    try {
        await loadFacilities();
        setupFilters();
    } catch (error) {
        console.error('Error loading admin page:', error);
    }
});

async function loadFacilities() {
    try {
        const facilities = await getFacilities();
        const facilitySelect = document.getElementById('facilitySelect');
        
        facilities.forEach(facility => {
            const option = document.createElement('option');
            option.value = facility.id;
            option.textContent = facility.name;
            facilitySelect.appendChild(option);
        });

        facilitySelect.addEventListener('change', async function() {
            currentFacilityId = this.value;
            document.getElementById('selectedFacilityName').textContent = 
                this.options[this.selectedIndex].text;
            await loadUnits();
        });
    } catch (error) {
        console.error('Error loading facilities:', error);
    }
}

function setupFilters() {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentStatus = this.dataset.status;
            loadUnits();
        });
    });

    document.getElementById('searchBtn').addEventListener('click', loadUnits);
}

async function loadUnits() {
    if (!currentFacilityId) {
        document.getElementById('adminUnitsList').innerHTML = '<p>Please select a facility first.</p>';
        return;
    }

    try {
        const units = await getAdminUnits(currentFacilityId, currentStatus === 'all' ? null : currentStatus);
        const unitsList = document.getElementById('adminUnitsList');
        
        if (units.length === 0) {
            unitsList.innerHTML = '<p>No units found with the selected criteria.</p>';
            return;
        }

        unitsList.innerHTML = units.map(unit => `
            <div class="admin-unit-card">
                <h3>Unit ${unit.id} | ${unit.size} | Status: <span class="status-badge status-${unit.status}">${unit.status}</span></h3>
                ${unit.customer ? `
                    <p><strong>Customer:</strong> ${unit.customer.name} | ${unit.customer.email}</p>
                    <p><strong>Rental:</strong> ${unit.rentalStart} - ${unit.rentalEnd || 'Ongoing'}</p>
                ` : ''}
                ${unit.status === 'problem' ? `<p style="color: red;"><strong>Issue:</strong> ${unit.issue || 'Payment problem'}</p>` : ''}
                <div class="rental-actions">
                    <button class="btn btn-secondary" onclick="viewUnitDetails('${unit.id}')">View Details</button>
                    <button class="btn btn-primary" onclick="openChangeStatusModal('${unit.id}', '${unit.status}')">Change Status</button>
                    ${unit.customer ? `<button class="btn btn-secondary" onclick="contactCustomer('${unit.customer.email}')">Contact</button>` : ''}
                </div>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error loading units:', error);
        document.getElementById('adminUnitsList').innerHTML = '<p>Error loading units. Please try again later.</p>';
    }
}

function openChangeStatusModal(unitId, currentStatus) {
    document.getElementById('statusUnitId').textContent = unitId;
    document.getElementById('currentStatus').textContent = currentStatus;
    document.getElementById('changeStatusModal').style.display = 'block';
    
    // Set default based on current status
    if (currentStatus === 'available') {
        document.querySelector('input[name="newStatus"][value="unavailable"]').checked = true;
    } else {
        document.querySelector('input[name="newStatus"][value="available"]').checked = true;
    }
}

document.querySelector('#changeStatusModal .close').addEventListener('click', () => {
    document.getElementById('changeStatusModal').style.display = 'none';
});

document.getElementById('changeStatusForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const unitId = document.getElementById('statusUnitId').textContent;
    const newStatus = document.querySelector('input[name="newStatus"]:checked').value;
    const reason = document.getElementById('statusReason').value;
    const notes = document.getElementById('statusNotes').value;

    try {
        await updateUnitStatus(unitId, {
            status: newStatus,
            reason: reason,
            notes: notes
        });

        alert('Status updated successfully!');
        document.getElementById('changeStatusModal').style.display = 'none';
        await loadUnits();
    } catch (error) {
        alert('Error updating status: ' + error.message);
    }
});

function viewUnitDetails(unitId) {
    // Would show detailed unit information
    alert('Unit details for ' + unitId);
}

function contactCustomer(email) {
    window.location.href = `mailto:${email}`;
}




