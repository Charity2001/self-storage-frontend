// My Units page functionality

document.addEventListener('DOMContentLoaded', async () => {
    if (!await requireAuth()) return;

    try {
        await loadMyUnits();
    } catch (error) {
        console.error('Error loading units:', error);
    }
});

async function loadMyUnits() {
    try {
        const bookings = await getBookings();
        const unitsList = document.getElementById('unitsList');
        
        if (bookings.length === 0) {
            unitsList.innerHTML = '<p>You have no active rentals. <a href="browse.html">Browse storage facilities</a> to get started!</p>';
            return;
        }

        unitsList.innerHTML = bookings.map(booking => `
            <div class="section">
                <h3>Unit ${booking.unitId}</h3>
                <p><strong>Facility:</strong> ${booking.facilityName}</p>
                <p><strong>Size:</strong> ${booking.unitSize}</p>
                <p><strong>Status:</strong> ${booking.status}</p>
                <p><strong>Rental Period:</strong> ${booking.billingOption}</p>
                <p><strong>Started:</strong> ${booking.startDate}</p>
                <p><strong>Next Payment:</strong> ${booking.nextPaymentDate} ($${booking.monthlyAmount})</p>
                <div class="rental-actions">
                    <button class="btn btn-primary" onclick="window.location.href='access-control.html?unit=${booking.unitId}'">Unlock</button>
                    <button class="btn btn-secondary" onclick="window.location.href='access-control.html?unit=${booking.unitId}'">Manage Access</button>
                    <button class="btn btn-secondary" onclick="cancelRental('${booking.id}')">Cancel Rental</button>
                </div>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error loading units:', error);
        document.getElementById('unitsList').innerHTML = '<p>Error loading units. Please try again later.</p>';
    }
}

function cancelRental(bookingId) {
    if (confirm('Are you sure you want to cancel this rental?')) {
        const endDate = prompt('Enter the end date for your rental (YYYY-MM-DD):');
        const reason = prompt('Reason for cancellation:');
        
        if (endDate && reason) {
            cancelBooking(bookingId, {
                endDate: endDate,
                reason: reason
            }).then(() => {
                alert('Rental cancelled successfully.');
                loadMyUnits();
            }).catch(error => {
                alert('Error cancelling rental: ' + error.message);
            });
        }
    }
}




