document.addEventListener("DOMContentLoaded", function() {

// ================= COUNTER =================

function animateCounters() {
    const counters = document.querySelectorAll(".stat-box h2");

    counters.forEach(counter => {
        const target = parseInt(counter.innerText);
        let count = 0;
        const speed = target / 100;

        const update = () => {
            if (count < target) {
                count += speed;

                if (counter.closest(".warranty-box")) {
                    counter.innerText = Math.ceil(count);
                } else {
                    counter.innerText = Math.ceil(count) + "+";
                }

                requestAnimationFrame(update);
            } else {
                if (counter.closest(".warranty-box")) {
                    counter.innerText = target;
                } else {
                    counter.innerText = target + "+";
                }
            }
        };

        update();
    });
}


// ================= SCROLL FADE =================

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("fade-section", "visible");
        }
    });
}, { threshold: 0.2 });

sections.forEach(section => {
    section.classList.add("fade-section");
    observer.observe(section);
});


// ================= EMI =================

let emiChart;

window.calculateEMI = function() {

    let P = parseFloat(document.getElementById("loanAmount").value);
    let annualRate = parseFloat(document.getElementById("interestRate").value);
    let years = parseFloat(document.getElementById("loanTenure").value);

    if (!P || !annualRate || !years) {
        document.getElementById("emiResult").innerText = "Please fill all fields.";
        return;
    }

    let R = annualRate / 12 / 100;
    let N = years * 12;

    let EMI = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1);
    let totalPayment = EMI * N;
    let totalInterest = totalPayment - P;

    document.getElementById("emiResult").innerText =
        "Monthly EMI: ₹" + EMI.toFixed(0);

    let ctx = document.getElementById("emiChart");

    if (emiChart) emiChart.destroy();

    emiChart = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: ['Principal', 'Interest'],
            datasets: [{
                data: [P, totalInterest],
                backgroundColor: ['#0b1c2d', '#ff9800']
            }]
        }
    });
};


// ================= PAYBACK =================

window.calculatePayback = function() {

    let cost = parseFloat(document.getElementById("systemCost").value);
    let before = parseFloat(document.getElementById("beforeBill").value);
    let after = parseFloat(document.getElementById("afterBill").value);

    if (!cost || !before || !after) {
        document.getElementById("paybackResult").innerText = "Please fill all fields.";
        return;
    }

    let monthlySavings = before - after;

    if (monthlySavings <= 0) {
        document.getElementById("paybackResult").innerText =
            "Monthly savings must be greater than zero.";
        return;
    }

    let annualSavings = monthlySavings * 12;
    let payback = (cost / annualSavings).toFixed(1);

    document.getElementById("paybackResult").innerText =
        "Annual Savings: ₹" + annualSavings.toFixed(0) +
        " | Payback Period: " + payback + " Years";
};


// ================= WHATSAPP =================

function sendWhatsApp(){
const name = document.getElementById("name").value;
const mobile = document.getElementById("mobile").value;
const location = document.getElementById("locationInput").value;
const service = document.getElementById("serviceType").value;

const message =
`Hello M.R Solar Systems,
I am ${name} from ${location}.
I am interested in ${service}.
Please share subsidy & pricing details.
Mobile: ${mobile}`;

window.open("https://wa.me/919154777773?text=" + encodeURIComponent(message));
}

// ================= SMART LEAD POPUP =================

setTimeout(function () {

    const popup = document.getElementById("leadPopupOverlay");

    if (popup && !sessionStorage.getItem("leadPopupShown")) {
        popup.style.display = "flex";
        sessionStorage.setItem("leadPopupShown", "true");
    }

}, 10000);


// ================= PROJECT GALLERY SYSTEM =================

let currentGallery = [];
let currentIndex = 0;
let slideInterval;

const residentialImages = [
    { src: "assets/images/res1.jpeg", caption: "5 kW Tata Power Solar Rooftop • Tenali, AP" },
    { src: "assets/images/res2.jpeg", caption: "3 kW PM Surya Ghar DCR System • Tenali, AP" },
    { src: "assets/images/res3.jpeg", caption: "5 kW Elevated HDG Structure • Guntur, AP" },
    { src: "assets/images/res4.jpeg", caption: "3 kW Residential Bifacial Plant • Bapatla, AP" },
    { src: "assets/images/res6.jpeg", caption: "5 kW Tata Dual-Glass System • Vijayawada, AP" },
    { src: "assets/images/res11.jpeg", caption: "10 kW Commercial Bifacial Plant • Bapatla, AP" },
    { src: "assets/images/res12.jpeg", caption: "3 kW Waaree DCR Rooftop • Tenali, AP" },
    { src: "assets/images/res13.jpeg", caption: "3 kW Govt Subsidy Installation • Repalle, AP" },
    { src: "assets/images/res14.jpeg", caption: "Smart Inverter & ACDB/DCDB Setup • Tenali, AP" },
    { src: "assets/images/res16.jpeg", caption: "5 kW High-Rise Elevated Solar • Guntur, AP" },
    { src: "assets/images/res17.jpeg", caption: "4 kW Residential Net-Metered • Chirala, AP" },
    { src: "assets/images/res18.jpeg", caption: "3 kW Tata Power Solar Kit • Repalle, AP" },
    { src: "assets/images/res19.jpeg", caption: "6 kW Dual-Glass Home System • Vijayawada, AP" },
    { src: "assets/images/res20.jpeg", caption: "20 kW High-Yield TOPCon Plant • Chirala, AP" },
    { src: "assets/images/res21.jpeg", caption: "5 kW Waaree N-Type TOPCon • Tenali, AP" },
    { src: "assets/images/res22.jpeg", caption: "APCPDCL Bi-Directional Net-Meter • Tenali, AP" },
    { src: "assets/images/res24.jpeg", caption: "3 kW PM Surya Ghar Rooftop • Bapatla, AP" },
    { src: "assets/images/res25.jpeg", caption: "5 kW Coastal Wind-Rated HDG • Repalle, AP" }
];

const commercialImages = [];

function renderGallerySlide() {
    const item = currentGallery[currentIndex];
    const image = document.getElementById("galleryImage");
    const captionEl = document.getElementById("galleryCaption");
    if (!item || !image) return;
    const src = typeof item === "string" ? item : item.src;
    const cap = typeof item === "string" ? "" : item.caption;
    image.src = src;
    if (captionEl) {
        captionEl.textContent = cap ? `${cap} (${currentIndex + 1} / ${currentGallery.length})` : "";
        captionEl.style.display = cap ? "block" : "none";
    }
}

window.openGallery = function(type, startIdx) {
    const overlay = document.getElementById("galleryOverlay");
    const image = document.getElementById("galleryImage");
    const comingSoon = document.getElementById("comingSoonText");
    const controls = document.querySelector(".gallery-controls");

    overlay.style.display = "flex";

    currentGallery = type === "residential" ? residentialImages : commercialImages;

    if (currentGallery.length === 0) {
        image.style.display = "none";
        controls.style.display = "none";
        comingSoon.innerText = "Project images will be updated soon.";
        comingSoon.style.display = "block";
        return;
    }

    comingSoon.style.display = "none";
    image.style.display = "block";
    controls.style.display = "flex";

    currentIndex = typeof startIdx === "number" && startIdx >= 0 && startIdx < currentGallery.length ? startIdx : 0;
    renderGallerySlide();
    startAutoSlide();
};

window.closeGallery = function() {
    document.getElementById("galleryOverlay").style.display = "none";
    stopAutoSlide();
};

window.nextImage = function() {

    stopAutoSlide();

    currentIndex = (currentIndex + 1) % currentGallery.length;
    renderGallerySlide();

    startAutoSlide();
};

window.prevImage = function() {

    stopAutoSlide();

    currentIndex = (currentIndex - 1 + currentGallery.length) % currentGallery.length;
    renderGallerySlide();

    startAutoSlide();
};
function startAutoSlide() {
    clearInterval(slideInterval);
    slideInterval = setInterval(() => {
        nextImage();
    }, 3000);
}

function stopAutoSlide() {
    clearInterval(slideInterval);
}

}); // END DOMContentLoaded



// ===== GLOBAL CLOSE FUNCTION (IMPORTANT FIX) =====
function closeLeadPopup() {
    const popup = document.getElementById("leadPopupOverlay");
    if (popup) {
        popup.style.display = "none";
    }
}


