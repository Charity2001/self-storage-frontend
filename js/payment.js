// Payment page functionality

document.addEventListener('DOMContentLoaded', async () => {
    if (!await requireAuth()) return;

    try {
        await loadPaymentMethods();
        loadOrderSummary();
        setupPaymentForm();
    } catch (error) {
        console.error('Error loading payment page:', error);
    }
});

async function loadPaymentMethods() {
    try {
        const methods = await getPaymentMethods();
        const methodsList = document.getElementById('paymentMethodsList');
        
        if (methods.length === 0) {
            methodsList.innerHTML = '<p>No payment methods saved. Please add one.</p>';
            return;
        }

        methodsList.innerHTML = methods.map(method => `
            <div class="payment-method-card" onclick="selectPaymentMethod('${method.id}')">
                <div>
                    <strong>${method.type === 'card' ? '💳' : '🏦'} ${method.type === 'card' ? `•••• ${method.last4}` : 'EFT Account'}</strong>
                    ${method.type === 'card' ? `<p>Expires: ${method.expiryDate}</p>` : `<p>Account: ${method.accountNumber}</p>`}
                </div>
                <button class="btn btn-primary">Select</button>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error loading payment methods:', error);
    }
}

function loadOrderSummary() {
    const bookingData = JSON.parse(sessionStorage.getItem('bookingData') || '{}');
    
    if (!bookingData.unitId) {
        alert('No booking data found. Redirecting to browse page.');
        window.location.href = 'browse.html';
        return;
    }

    document.getElementById('summaryUnit').textContent = `${bookingData.unitId}, ${bookingData.unitSize}`;
    document.getElementById('summaryDuration').textContent = bookingData.billing === 'prepay' ? 'Pre-pay' : 
                                                           bookingData.billing === 'monthly' ? 'Monthly Recurring' : 
                                                           'Yearly Recurring';
    document.getElementById('summaryTotal').textContent = bookingData.price + '/month';
}

function setupPaymentForm() {
    document.getElementById('addPaymentMethod').addEventListener('click', () => {
        document.getElementById('addPaymentModal').style.display = 'block';
    });

    document.querySelector('.close').addEventListener('click', () => {
        document.getElementById('addPaymentModal').style.display = 'none';
    });

    document.getElementById('paymentType').addEventListener('change', function() {
        const cardFields = document.getElementById('cardFields');
        const eftFields = document.getElementById('eftFields');
        
        if (this.value === 'card') {
            cardFields.style.display = 'block';
            eftFields.style.display = 'none';
        } else {
            cardFields.style.display = 'none';
            eftFields.style.display = 'block';
        }
    });

    document.getElementById('addPaymentForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        // Add payment method logic
        await addPaymentMethod({
            type: document.getElementById('paymentType').value,
            // ... other fields
        });
        document.getElementById('addPaymentModal').style.display = 'none';
        loadPaymentMethods();
    });

    document.getElementById('confirmBooking').addEventListener('click', confirmBooking);
}

let selectedPaymentMethod = null;

function selectPaymentMethod(methodId) {
    selectedPaymentMethod = methodId;
    document.querySelectorAll('.payment-method-card').forEach(card => {
        card.classList.remove('selected');
    });
    event.currentTarget.classList.add('selected');
}

async function confirmBooking() {
    if (!selectedPaymentMethod) {
        alert('Please select a payment method.');
        return;
    }

    const bookingData = JSON.parse(sessionStorage.getItem('bookingData') || '{}');
    
    try {
        const booking = await createBooking({
            ...bookingData,
            paymentMethodId: selectedPaymentMethod
        });

        alert('Booking confirmed!');
        sessionStorage.removeItem('bookingData');
        window.location.href = 'index.html';
    } catch (error) {
        alert('Error confirming booking: ' + error.message);
    }
}




