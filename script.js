/* ===== SELECT ELEMENTS ===== */
const nameInput = document.getElementById("name");
const phoneInput = document.getElementById("phone");
const dateInput = document.getElementById("date");
const doctorSelect = document.getElementById("doctor");
const slotSelect = document.getElementById("slot");
const serviceSelect = document.getElementById("service");

/* ===== DOCTOR SCHEDULE DATA (DEMO) ===== */
const doctorSlots = {
    "Dr. Anil": ["10:00 AM", "11:00 AM", "12:00 PM", "4:00 PM"],
    "Dr. Meera": ["9:30 AM", "10:30 AM", "2:00 PM", "3:00 PM"],
    "Dr. Raj": ["11:00 AM", "1:00 PM", "5:00 PM"]
};

/* Booked slots (demo memory) */
let bookedSlots = {};

/* ===== LOAD SLOTS WHEN DOCTOR CHANGES ===== */
doctorSelect.addEventListener("change", () => {
    const doctor = doctorSelect.value;
    slotSelect.innerHTML = `<option value="">Select Time Slot</option>`;

    if (!doctor) return;

    doctorSlots[doctor].forEach(slot => {
        const key = doctor + slot;
        if (!bookedSlots[key]) {
            slotSelect.innerHTML += `<option value="${slot}">${slot}</option>`;
        }
    });
});

/* ===== FORM SUBMIT + PAYMENT ===== */
document.getElementById("appointmentForm")
    .addEventListener("submit", function (e) {
        e.preventDefault();

        const name = nameInput.value.trim();
        const phone = phoneInput.value.trim();
        const date = dateInput.value;
        const doctor = doctorSelect.value;
        const slot = slotSelect.value;
        const service = serviceSelect.value;
        const amount = serviceSelect.options[serviceSelect.selectedIndex].getAttribute("data-amount");

        if (!doctor || !slot || !service) {
            alert("Please fill all fields correctly.");
            return;
        }

        /* LOCK SLOT DEMO */
        bookedSlots[doctor + slot] = true;

        /* RAZORPAY OPTIONS */
        const options = {
            key: "rzp_test_1DP5mmOlF5G5ag", // TEST KEY
            amount: amount * 100,
            currency: "INR",
            name: "CarePlus Clinic",
            description: service,
            handler: function (response) {
                alert("Appointment & Payment Successful!");

                const msg = `Appointment Confirmed
Patient: ${name}
Doctor: ${doctor}
Date: ${date}
Time: ${slot}
Service: ${service}
Payment ID: ${response.razorpay_payment_id}`;

                window.open(`https://wa.me/919999999999?text=${encodeURIComponent(msg)}`, "_blank");
            },
            prefill: {
                name: name,
                contact: phone
            },
            theme: { color: "#0ea5e9" }
        };

        const rzp = new Razorpay(options);
        rzp.open();
    });




const hamburger = document.getElementById("hamburger");
const nav = document.querySelector(".nav");

hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    nav.classList.toggle("active");
});

// Close menu when link clicked
document.querySelectorAll(".nav a").forEach(link => {
    link.addEventListener("click", () => {
        hamburger.classList.remove("active");
        nav.classList.remove("active");
    });
});

const translations = {
    en: {
        nav_services: "Services",
        nav_doctors: "Doctors",
        nav_appointment: "Appointment",
        nav_contact: "Contact",
        hero_title: "Quality Healthcare You Can Trust",
        hero_desc: "Book appointments with experienced doctors easily.",
        appointment_title: "Book Appointment"
    },

    kn: {
        nav_services: "ಸೇವೆಗಳು",
        nav_doctors: "ವೈದ್ಯರು",
        nav_appointment: "ನೇಮಕಾತಿ",
        nav_contact: "ಸಂಪರ್ಕ",
        hero_title: "ನೀವು ನಂಬಬಹುದಾದ ಗುಣಮಟ್ಟದ ಆರೋಗ್ಯ ಸೇವೆ",
        hero_desc: "ಅನುಭವಸಂಪನ್ನ ವೈದ್ಯರೊಂದಿಗೆ ಸುಲಭವಾಗಿ ನೇಮಕಾತಿ ಬುಕ್ ಮಾಡಿ.",
        appointment_title: "ನೇಮಕಾತಿ ಬುಕ್ ಮಾಡಿ"
    }
};

const buttons = document.querySelectorAll(".lang-switch button");

buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        const lang = btn.dataset.lang;

        buttons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        document.querySelectorAll("[data-i18n]").forEach(el => {
            const key = el.dataset.i18n;
            el.textContent = translations[lang][key];
        });

        localStorage.setItem("lang", lang);
    });
});

/* Load saved language */
const savedLang = localStorage.getItem("lang") || "en";
document.querySelector(`.lang-switch button[data-lang="${savedLang}"]`).click();
