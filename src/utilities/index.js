// Get all booked doctor details from localStorage
export const getDetails = () => {
    const details = localStorage.getItem('details');
    if (details) {
        return JSON.parse(details);
    }
    return [];
};

// Add a new doctor to the appointment list
export const addDetail = doctor => {
    const details = getDetails();
    const isExist = details.find(d => d.id === doctor.id);
    if (isExist) {
        return false; // Already booked
    }
    details.push(doctor);
    localStorage.setItem('details', JSON.stringify(details));
    return true; // Successfully added
};

// Remove a doctor by ID from the appointment list
export const removeDetails = id => {
    const details = getDetails();
    const remainingDetails = details.filter(detail => detail.id !== id);
    localStorage.setItem('details', JSON.stringify(remainingDetails));
};
