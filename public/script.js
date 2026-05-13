document.addEventListener('DOMContentLoaded', () => {
    const waitlistForm = document.getElementById('waitlist-form');
    const pitchTextarea = document.getElementById('pitch');
    const charCount = document.getElementById('char-count');
    const submitBtn = document.getElementById('submit-btn');
    const formContainer = document.getElementById('form-container');
    const successContainer = document.getElementById('success-container');
    const referralLinkInput = document.getElementById('referral-link');
    const copyBtn = document.getElementById('copy-btn');
    const waitlistPosition = document.getElementById('waitlist-position');

    // 1. Character Count
    pitchTextarea.addEventListener('input', () => {
        const length = pitchTextarea.value.length;
        charCount.textContent = `${length}/140`;
        if (length >= 140) {
            charCount.style.color = '#ff4757';
        } else {
            charCount.style.color = 'var(--text-light)';
        }
    });

    // 2. Fetch Initial Stats
    const fetchStats = async () => {
        try {
            const response = await fetch('/api/waitlist/stats');
            const data = await response.json();
            
            animateCount('stat-founders', data.totalCount);
            animateCount('stat-cities', data.citiesCount);
            animateCount('stat-ideas', data.ideasCount);
        } catch (error) {
            console.error('Failed to fetch stats:', error);
        }
    };

    const animateCount = (id, target) => {
        const el = document.getElementById(id);
        let current = 0;
        const duration = 2000; // 2 seconds
        const stepTime = Math.abs(Math.floor(duration / target));
        
        if (target === 0) {
            el.textContent = '0';
            return;
        }

        const timer = setInterval(() => {
            current += 1;
            el.textContent = current;
            if (current >= target) {
                el.textContent = target;
                clearInterval(timer);
            }
        }, stepTime || 10);
    };

    fetchStats();

    // 3. Form Submission
    waitlistForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Add loading state
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;

        const formData = new FormData(waitlistForm);
        const payload = Object.fromEntries(formData.entries());

        try {
            const response = await fetch('/api/waitlist/join', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            const data = await response.json();

            if (response.ok) {
                showSuccess(data);
            } else {
                alert(data.error || 'Something went wrong. Please try again.');
            }
        } catch (error) {
            alert('Failed to connect to server. Please check your connection.');
        } finally {
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
        }
    });

    const showSuccess = (data) => {
        formContainer.classList.add('hidden');
        successContainer.classList.remove('hidden');
        
        waitlistPosition.textContent = `#${data.position}`;

        // Confetti!
        confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#6C47FF', '#00B4FF', '#ffffff']
        });

        // Update stats live
        fetchStats();
    };

    // 4. GSAP Animations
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

    // 7. Smooth Scroll
    document.querySelector('.nav-btn').addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = e.target.getAttribute('href');
        document.querySelector(targetId).scrollIntoView({
            behavior: 'smooth'
        });
    });

    // 8. Legal Modals
    window.openModal = (id) => {
        document.getElementById(id).style.display = 'block';
        document.body.style.overflow = 'hidden'; // Prevent scroll
    };

    window.closeModal = (id) => {
        document.getElementById(id).style.display = 'none';
        document.body.style.overflow = 'auto'; // Restore scroll
    };

    // Close on outside click
    window.onclick = (event) => {
        if (event.target.classList.contains('modal')) {
            event.target.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    };
});
