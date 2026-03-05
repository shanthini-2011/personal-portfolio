document.addEventListener("DOMContentLoaded", function() {
    
    // --- 1. SCROLL REVEAL ANIMATION ---
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            }
        });
    }, { threshold: 0.1 });

    const hiddenElements = document.querySelectorAll('.hidden');
    hiddenElements.forEach((el) => observer.observe(el));


    // --- 2. ADVANCED TYPING EFFECT (LOOPING MULTIPLE ROLES) ---
    const roles = [
        "Computer Science Engineering Student", //
        "Aspiring Web Developer", 
        "Full Stack Developer"
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typeWriterElement = document.getElementById("typewriter");

    function typeEffect() {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            typeWriterElement.innerHTML = currentRole.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typeWriterElement.innerHTML = currentRole.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = isDeleting ? 40 : 100;

        if (!isDeleting && charIndex === currentRole.length) {
            typeSpeed = 2000; 
            isDeleting = true;
        } 
        else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length; 
            typeSpeed = 400; 
        }

        setTimeout(typeEffect, typeSpeed);
    }
    
    setTimeout(typeEffect, 500); 


    // --- 3. 3D TILT EFFECT FOR ALL CARDS ---
    const tiltCards = document.querySelectorAll('.tilt-card');
    
    tiltCards.forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left; 
            const y = e.clientY - rect.top;  
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * -15; 
            const rotateY = ((x - centerX) / centerX) * 15;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
            card.style.transition = 'transform 0.5s ease';
        });
        
        card.addEventListener('mouseenter', () => {
            card.style.transition = 'none';
        });
    });


    // --- 4. CONTACT FORM WITH EMAILJS ---
    
    // Initialize EmailJS with your Public Key
    emailjs.init("KNh-_IRc5lnpsTDq9");

    const contactForm = document.getElementById("contact-form");
    if (contactForm) {
        contactForm.addEventListener("submit", function(event) {
            event.preventDefault(); 
            
            // Change button text to show it's working
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerHTML;
            submitBtn.innerHTML = "Sending... ⏳";
            
            // Send the form using your Service ID and Template ID
            emailjs.sendForm('service_693k06q', 'template_nw7bp8p', this)
                .then(function() {
                    alert("Super! Your message has been sent successfully. 🚀");
                    contactForm.reset();
                    submitBtn.innerHTML = originalBtnText;
                }, function(error) {
                    alert("Oops! Something went wrong. Error: " + JSON.stringify(error));
                    submitBtn.innerHTML = originalBtnText;
                    console.log("EmailJS Error: ", error);
                });
        });
    }
    
});