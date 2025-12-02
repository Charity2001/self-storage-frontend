// API helper functions for making requests to the backend

// Make authenticated API request
async function apiRequest(endpoint, method = 'GET', body = null) {
    try {
        const token = await getAuthToken();
        if (!token) {
            throw new Error('Not authenticated');
        }

        const options = {
            method: method,
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        };

        if (body) {
            options.body = JSON.stringify(body);
        }

        const response = await fetch(`${API_BASE_URL}${endpoint}`, options);
        
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'API request failed');
        }

        return await response.json();
    } catch (error) {
        console.error('API request error:', error);
        throw error;
    }
}

// API Endpoints - These match what your backend team will implement

// Facilities
async function getFacilities() {
    return apiRequest('/facilities');
}

async function getFacility(facilityId) {
    return apiRequest(`/facilities/${facilityId}`);
}

// Units
async function getUnits(facilityId, filters = {}) {
    const queryParams = new URLSearchParams(filters).toString();
    return apiRequest(`/facilities/${facilityId}/units?${queryParams}`);
}

async function getUnit(unitId) {
    return apiRequest(`/units/${unitId}`);
}

// Bookings
async function createBooking(bookingData) {
    return apiRequest('/bookings', 'POST', bookingData);
}

async function getBookings() {
    return apiRequest('/bookings');
}

async function getBooking(bookingId) {
    return apiRequest(`/bookings/${bookingId}`);
}

async function cancelBooking(bookingId, cancellationData) {
    return apiRequest(`/bookings/${bookingId}`, 'DELETE', cancellationData);
}

// Payment Methods
async function getPaymentMethods() {
    return apiRequest('/payment-methods');
}

async function addPaymentMethod(paymentData) {
    return apiRequest('/payment-methods', 'POST', paymentData);
}

async function updatePaymentMethod(methodId, paymentData) {
    return apiRequest(`/payment-methods/${methodId}`, 'PUT', paymentData);
}

async function deletePaymentMethod(methodId) {
    return apiRequest(`/payment-methods/${methodId}`, 'DELETE');
}

// Access Control
async function unlockUnit(unitId) {
    return apiRequest(`/units/${unitId}/unlock`, 'POST');
}

async function getUnitAccess(unitId) {
    return apiRequest(`/units/${unitId}/access`);
}

async function shareAccess(unitId, shareData) {
    return apiRequest(`/units/${unitId}/share`, 'POST', shareData);
}

async function revokeAccess(unitId, userId) {
    return apiRequest(`/units/${unitId}/share/${userId}`, 'DELETE');
}

// Invoices
async function getInvoices() {
    return apiRequest('/invoices');
}

// Admin
async function getAdminUnits(facilityId, status = null) {
    const endpoint = status 
        ? `/admin/units?facility=${facilityId}&status=${status}`
        : `/admin/units?facility=${facilityId}`;
    return apiRequest(endpoint);
}

async function updateUnitStatus(unitId, statusData) {
    return apiRequest(`/admin/units/${unitId}/status`, 'PUT', statusData);
}




