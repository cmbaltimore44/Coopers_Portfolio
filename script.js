const cards = document.querySelectorAll('.project-card');

cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-8px) scale(1.02)';
        card.style.boxShadow = '0 10px 20px rgba(0,0,0,0.2)';
        card.style.transition = 'all 0.3s ease';
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
        card.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
    });
});

const gradDate = new Date("May 20, 2028 09:00:00").getTime();
const startDate = new Date("August 25, 2024 09:00:00").getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const distance = gradDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));

    document.getElementById("countdown-timer").innerHTML = `${days}d ${hours}h ${minutes}m`;

    const totalDuration = gradDate - startDate;
    const elapsed = now - startDate;
    const progressPercent = Math.min(Math.max((elapsed / totalDuration) * 100, 0), 100);

    document.getElementById("graduation-progress").style.width = progressPercent + "%";
    document.getElementById("percent-complete").innerHTML = progressPercent.toFixed(2) + "% Complete";
}

if (document.getElementById('academic-status')) {
    updateCountdown();
    setInterval(updateCountdown, 1000 * 60);
}

const form = document.querySelector('#contact-form')

if (form) {
    form.addEventListener('submit', (event) => {
        event.preventDefault()

        const feedback = document.getElementById('form-feedback');
        form.style.display = 'none';

        if (feedback) {
            feedback.style.display = 'block';
        }

        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;


        console.log('Your form has been submitted!  Thanks!')
        console.log(`Name: ${name} \n Email: ${email} \n Subject: ${subject} \n Message: ${message}`)
    })
}

const toggleBtn = document.getElementById('toggle-timer-btn');
const timerContent = document.getElementById('timer-content');

if (toggleBtn && timerContent) {
    toggleBtn.addEventListener('click', () => {
        if (timerContent.style.display === 'none' || timerContent.style.display === '') {
            timerContent.style.display = 'block';
            toggleBtn.textContent = 'Hide Timer';
        }
        else {
            timerContent.style.display = 'none';
            toggleBtn.textContent = 'Show Timer';
        }
    });
}