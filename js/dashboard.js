// Dashboard page functionality

document.addEventListener('DOMContentLoaded', async () => {
    if (!await requireAuth()) return;

    try {
        // Load user info
        const user = await checkAuth();
        if (user) {
            const customerNameEl = document.getElementById('customerName');
            if (customerNameEl) {
                customerNameEl.textContent = user.attributes?.name || user.attributes?.email || 'Customer';
            }
        }

        // Load active rentals
        await loadActiveRentals();
        
        // Load stats
        await loadStats();
    } catch (error) {
        console.error('Error loading dashboard:', error);
    }
});

async function loadActiveRentals() {
    try {
        const bookings = await getBookings();
        const activeBookings = bookings.filter(b => b.status === 'active');
        
        const rentalsList = document.getElementById('activeRentalsList');
        if (!rentalsList) return;

        if (activeBookings.length === 0) {
            rentalsList.innerHTML = '<p>No active rentals. <a href="browse.html">Browse storage facilities</a> to get started!</p>';
            return;
        }

        rentalsList.innerHTML = activeBookings.map(booking => `
            <div class="rental-card">
                <div class="rental-info">
                    <h3>Unit ${booking.unitId} | Facility: ${booking.facilityName}</h3>
                    <p>Size: ${booking.unitSize} | Status: ${booking.status}</p>
                </div>
                <div class="rental-actions">
                    <button class="btn btn-primary" onclick="window.location.href='access-control.html?unit=${booking.unitId}'">Unlock</button>
                    <button class="btn btn-secondary" onclick="window.location.href='my-units.html'">Manage</button>
                    <button class="btn btn-secondary" onclick="viewUnitDetails('${booking.id}')">View Details</button>
                </div>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error loading rentals:', error);
        document.getElementById('activeRentalsList').innerHTML = '<p>Error loading rentals. Please try again later.</p>';
    }
}

async function loadStats() {
    try {
        const bookings = await getBookings();
        const activeBookings = bookings.filter(b => b.status === 'active');
        
        document.getElementById('activeRentals').textContent = activeBookings.length;
        
        // Calculate upcoming payment (simplified)
        if (activeBookings.length > 0) {
            const nextPayment = activeBookings[0].nextPaymentDate;
            const amount = activeBookings[0].monthlyAmount || 0;
            document.getElementById('upcomingPayment').textContent = `$${amount} - Due ${nextPayment || 'N/A'}`;
        }
    } catch (error) {
        console.error('Error loading stats:', error);
    }
}

function viewUnitDetails(bookingId) {
    window.location.href = `my-units.html?booking=${bookingId}`;
}




