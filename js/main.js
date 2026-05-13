document.addEventListener('DOMContentLoaded', () => {
    const waitlistForm = document.getElementById('waitlistForm');
    const pitchTextarea = document.getElementById('pitch');
    const charCount = document.getElementById('char-count');
    const submitBtn = document.getElementById('submit-btn');

    // 1. Character Count
    if (pitchTextarea) {
        pitchTextarea.addEventListener('input', () => {
            const length = pitchTextarea.value.length;
            charCount.textContent = `${length}/140`;
            if (length >= 140) {
                charCount.style.color = '#ff4757';
            } else {
                charCount.style.color = 'var(--text-light)';
            }
        });
    }

    // 2. Form Submission for Netlify
    if (waitlistForm) {
        waitlistForm.addEventListener('submit', function(e) {
            e.preventDefault()
            
            const form = e.target
            const data = new FormData(form)
            
            // Show loading state
            const btn = form.querySelector('button[type="submit"]')
            const btnText = btn.querySelector('.btn-text') || btn;
            const originalText = btnText.innerHTML;
            
            btnText.innerHTML = 'Submitting... ⏳'
            btn.disabled = true
            
            fetch('/', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded'
                },
                body: new URLSearchParams(data).toString()
            })
            .then(() => {
                // Hide form
                form.style.display = 'none'
                
                // Show success message
                document.getElementById('successMsg').style.display = 'block'
                
                // Confetti!
                if (window.confetti) {
                    confetti({
                        particleCount: 150,
                        spread: 70,
                        origin: { y: 0.6 },
                        colors: ['#6C47FF', '#00B4FF', '#ffffff']
                    });
                }
            })
            .catch((error) => {
                btnText.innerHTML = originalText;
                btn.disabled = false;
                alert('Something went wrong. Please try again!');
            })
        });
    }

    // 3. GSAP Animations
    if (window.gsap && window.ScrollTrigger) {
        gsap.registerPlugin(ScrollTrigger);
        gsap.utils.toArray('.reveal').forEach((elem) => {
            gsap.to(elem, {
                scrollTrigger: {
                    trigger: elem,
                    start: 'top 85%',
                    toggleActions: 'play none none none'
                },
                opacity: 1,
                y: 0,
                duration: 1,
                ease: 'power3.out'
            });
        });
    }

    // 4. Smooth Scroll
    const navBtn = document.querySelector('.nav-btn');
    if (navBtn) {
        navBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = e.target.getAttribute('href');
            document.querySelector(targetId).scrollIntoView({
                behavior: 'smooth'
            });
        });
    }

    // 5. Legal Modals
    window.openModal = (id) => {
        document.getElementById(id).style.display = 'block';
        document.body.style.overflow = 'hidden';
    };

    window.closeModal = (id) => {
        document.getElementById(id).style.display = 'none';
        document.body.style.overflow = 'auto';
    };

    window.onclick = (event) => {
        if (event.target.classList.contains('modal')) {
            event.target.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    };
});

// 6. Copy Link Function
function copyLink() {
    const url = window.location.href
    navigator.clipboard.writeText(url)
    .then(() => {
        const btn = document.querySelector('.share-btn.copy')
        btn.innerHTML = '✅ Link Copied!'
        setTimeout(() => {
            btn.innerHTML = '🔗 Link Copy karo'
        }, 2000)
    })
}
