const appointments = []; // storage

// Function to book an appointment
function bookAppointment() {
    const BookingDateTimeInput = document.getElementById('bookingDateTime').value;

    if (BookingDateTimeInput === '') {
        alert('Please, select a date and time');
        return;
    }

    const now = new Date();
    const selectDateTime = new Date(BookingDateTimeInput);

    if (selectDateTime < now) {
        alert('You cannot book an appointment in the past');
    } else {
        const confirmationMessage = document.getElementById('confirmationMessage');
    confirmationMessage.innerHTML = `Appointment booked for ${BookingDateTimeInput}`;

        appointments.push(selectDateTime);
        displayAppointment();
    }
}

// Function to cancel an appointment
function cancelAppointment(index) {
    appointments.splice(index, 1);
    displayAppointment();
}

// Function to display all appointments
function displayAppointment() {
    const appointmentsList = document.getElementById('appointmentsList');
    appointmentsList.innerHTML = '';

    appointments.forEach((appointment, index) => {
        const li = document.createElement('li');
    li.textContent = `Appointment on ${appointment.toLocaleString()}`;

        const cancelButton = document.createElement('button');
        cancelButton.textContent = 'Cancel';
        cancelButton.onclick = () => cancelAppointment(index);

        li.appendChild(cancelButton);
        appointmentsList.appendChild(li);
    });
}