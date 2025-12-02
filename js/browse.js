// Browse facilities page functionality

let selectedFacilityId = null;

document.addEventListener('DOMContentLoaded', async () => {
    if (!await requireAuth()) return;

    try {
        await loadFacilities();
        setupFilters();
    } catch (error) {
        console.error('Error loading facilities:', error);
    }
});

async function loadFacilities() {
    try {
        const facilities = await getFacilities();
        const facilitiesList = document.getElementById('facilitiesList');
        
        if (facilities.length === 0) {
            facilitiesList.innerHTML = '<p>No facilities available at this time.</p>';
            return;
        }

        facilitiesList.innerHTML = facilities.map(facility => `
            <div class="facility-card">
                <h3>📍 ${facility.name}</h3>
                <p>${facility.address}</p>
                <p>⭐ ${facility.rating || 'N/A'} | ${facility.distance || 'N/A'} miles away</p>
                <p><strong>Available Units:</strong> ${facility.availableUnits || 0}</p>
                <p><strong>Sizes:</strong> ${facility.availableSizes?.join(', ') || 'N/A'}</p>
                <div class="facility-actions">
                    <button class="btn btn-secondary" onclick="viewFacilityDetails('${facility.id}')">View Details</button>
                    <button class="btn btn-primary" onclick="bookFacility('${facility.id}')">Book Now</button>
                </div>
            </div>
        `).join('');

        // Populate location filter
        const locationFilter = document.getElementById('locationFilter');
        facilities.forEach(facility => {
            const option = document.createElement('option');
            option.value = facility.id;
            option.textContent = facility.name;
            locationFilter.appendChild(option);
        });
    } catch (error) {
        console.error('Error loading facilities:', error);
        document.getElementById('facilitiesList').innerHTML = '<p>Error loading facilities. Please try again later.</p>';
    }
}

function setupFilters() {
    const locationFilter = document.getElementById('locationFilter');
    const sizeFilter = document.getElementById('sizeFilter');

    locationFilter.addEventListener('change', applyFilters);
    sizeFilter.addEventListener('change', applyFilters);
}

function applyFilters() {
    // Filter logic would go here
    // For now, just reload facilities
    loadFacilities();
}

function viewFacilityDetails(facilityId) {
    window.location.href = `booking.html?facility=${facilityId}`;
}

function bookFacility(facilityId) {
    window.location.href = `booking.html?facility=${facilityId}`;
}




