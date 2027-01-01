     //Appointment form validation
     const appointmentForm = document.getElementById("appointmentForm");

     if (appointmentForm) {

        appointmentForm.addEventListener("submit", function(event) {
            event.preventDefault();

            //Get form Values
            const name = document.getElementById("patientName").value;
            const email = document.getElementById("patientEmail").value;
            const phone = document.getElementById("patientPhone").value;
            const date = document.getElementById("appointmentDate").value;
            const services = document.getElementById("service").value;

            const message =document.getElementById("formMessage");

    // Check appointment date
        const today = new Date();

        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, "0");
        const day = String(today.getDate()).padStart (2, "0");

        const todayDate = `${year}-${month}-${day}`;

        if (date < todayDate) {
            message.textContent = "Please select  today or a future date.";
            message.style.color = "red";
            return;
        }

        // Display confirmation message
        message.textContent = 
        "Thank you, " + name + "! Your appointment request for service has been received.";


        message.style.color = "green";

        // Clear form
        appointmentForm.reset();
    });
}

// DYNAMIC CLINIC OPEN/CLOSED STATUS
function updateClinicStatus() {

    const status = document.getElementById("clinicStatus");

    if (!status) return;

    const now = new Date();

    const day = now.getDay();
    const hour = now.getHours();

    //MONDAY TO FRIDAY,8AM TO 6PM
    if (day >= 1 && day <=5 && hour >= 8 && hour < 18) {

        status.textContent = "OPEN";
        status.className = "open";

    } else {

        status.textContent = "CLOSED";
        status.className = "closed";

    }
}
// RUN immediately
updateClinicStatus();

//update every minute
setInterval(updateClinicStatus, 60000);