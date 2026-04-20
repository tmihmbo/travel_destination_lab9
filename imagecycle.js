// shortcut function
const $ = (id) => document.getElementById(id);

let bnrCntr = 0;
let slides = [];
let timer;
let isPaused = false;

// load JSON
const loadSlides = async () => {
    try {
        const response = await fetch('slides.json');
        slides = await response.json();

        if (slides.length > 0) {
            setupControls();
            cycle();
        }
    } catch (error) {
        console.log("Error loading slides:", error);
    }
};

// pause function
const pauseSlideshow = () => {
    const btn = $('btnToggle');
    isPaused = true;

    if (btn) {
        btn.innerHTML = "Continue";
        btn.classList.add('paused');
    }

    clearTimeout(timer);
};

// button setup
const setupControls = () => {
    const btn = $('btnToggle');

    btn.onclick = () => {
        if (isPaused) {
            isPaused = false;
            btn.innerHTML = "Pause";
            btn.classList.remove('paused');
            cycle();
        } else {
            pauseSlideshow();
        }
    };
};

// open popup
const openOffsetWindow = (url) => {
    pauseSlideshow();

    window.open(
        url,
        'popupWindow',
        'width=600,height=500,top=150,left=150'
    );
};

// slideshow loop
const cycle = () => {
    if (isPaused) return;

    const currentSlide = slides[bnrCntr];
<<<<<<< HEAD

    const img = $('slide_image');
    const location = $('location_name');
    const caption = $('slide_text');

    img.src = currentSlide.src;

    location.textContent = currentSlide.location;
    caption.textContent = currentSlide.caption;

=======
    const img = $('slide_image');

    img.src = currentSlide.src;

    // reset animation
>>>>>>> 24b0a3c2fab773375b617c8f60bd41b97c2bee84
    img.classList.remove("fade-in");
    void img.offsetWidth;
    img.classList.add("fade-in");

<<<<<<< HEAD
=======
    // click event
>>>>>>> 24b0a3c2fab773375b617c8f60bd41b97c2bee84
    img.onclick = () => openOffsetWindow(currentSlide.url);

    bnrCntr = (bnrCntr + 1) % slides.length;

    timer = setTimeout(cycle, 3000);
};