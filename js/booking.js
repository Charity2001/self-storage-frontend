// Booking page functionality

let selectedUnit = null;
let selectedSize = null;
let facilityData = null;

document.addEventListener('DOMContentLoaded', async () => {
    if (!await requireAuth()) return;

    // Get facility ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const facilityId = urlParams.get('facility');

    if (!facilityId) {
        alert('No facility selected. Redirecting to browse page.');
        window.location.href = 'browse.html';
        return;
    }

    try {
        facilityData = await getFacility(facilityId);
        document.getElementById('facilityName').textContent = facilityData.name;
        document.getElementById('facilityAddress').textContent = `📍 ${facilityData.address}`;
        
        await loadUnits(facilityId);
        setupBookingForm();
    } catch (error) {
        console.error('Error loading facility:', error);
    }
});

async function loadUnits(facilityId) {
    try {
        const units = await getUnits(facilityId, { status: 'available' });
        const unitsList = document.getElementById('unitsList');
        
        if (units.length === 0) {
            unitsList.innerHTML = '<p>No available units for the selected size.</p>';
            return;
        }

        unitsList.innerHTML = units.map(unit => `
            <div class="unit-card ${selectedUnit === unit.id ? 'selected' : ''}" onclick="selectUnit('${unit.id}', '${unit.size}', ${unit.price})">
                <div class="unit-info">
                    <h3>Unit ${unit.id}</h3>
                    <p>$${unit.price}/month</p>
                </div>
                <button class="btn btn-primary">Select</button>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error loading units:', error);
    }
}

function setupBookingForm() {
    // Size selector
    document.querySelectorAll('.size-option').forEach(option => {
        option.addEventListener('click', function() {
            document.querySelectorAll('.size-option').forEach(opt => opt.classList.remove('selected'));
            this.classList.add('selected');
            selectedSize = this.dataset.size;
            loadUnits(facilityData.id);
        });
    });

    // Indefinite checkbox
    document.getElementById('indefinite').addEventListener('change', function() {
        const durationSelect = document.getElementById('duration');
        durationSelect.disabled = this.checked;
        if (this.checked) {
            durationSelect.value = 'indefinite';
        }
    });

    // Discount code
    document.getElementById('applyDiscount').addEventListener('click', applyDiscount);

    // Continue to payment
    document.getElementById('continueToPayment').addEventListener('click', continueToPayment);
}

function selectUnit(unitId, size, price) {
    selectedUnit = unitId;
    document.querySelectorAll('.unit-card').forEach(card => card.classList.remove('selected'));
    event.currentTarget.classList.add('selected');
    updateTotal();
}

function applyDiscount() {
    const code = document.getElementById('discountCode').value;
    // Discount logic would be handled by backend
    updateTotal();
}

function updateTotal() {
    if (!selectedUnit) return;
    
    const unitCard = document.querySelector(`.unit-card[onclick*="${selectedUnit}"]`);
    const priceText = unitCard?.querySelector('p')?.textContent || '$0/month';
    const price = parseFloat(priceText.replace(/[^0-9.]/g, ''));
    
    document.getElementById('totalPrice').textContent = `$${price}`;
}

function continueToPayment() {
    if (!selectedUnit) {
        alert('Please select a unit first.');
        return;
    }

    const startDate = document.getElementById('startDate').value;
    const duration = document.getElementById('duration').value;
    const billing = document.querySelector('input[name="billing"]:checked').value;
    const discountCode = document.getElementById('discountCode').value;

    // Store booking data in sessionStorage
    sessionStorage.setItem('bookingData', JSON.stringify({
        facilityId: facilityData.id,
        facilityName: facilityData.name,
        unitId: selectedUnit,
        unitSize: selectedSize,
        startDate: startDate,
        duration: duration,
        billing: billing,
        discountCode: discountCode,
        price: document.getElementById('totalPrice').textContent
    }));

    window.location.href = 'payment.html';
}




