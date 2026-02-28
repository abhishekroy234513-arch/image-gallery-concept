const gallery = document.getElementById('gallery');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.querySelector('.close-btn');

// --- 1. Unsplash API Setup ---
const imageCount = 15; 
// PASTE YOUR UNSPLASH ACCESS KEY BETWEEN THE QUOTES BELOW:
const apiKey = 'aqxNPvUfZkEO2om3CRlegsVKYusWnWzojk0aTgJyMzI'; 
const apiUrl = `https://api.unsplash.com/photos/random?client_id=${apiKey}&count=${imageCount}`;

// --- 2. Fetch Images ---
async function getPhotos() {
    try {
        const response = await fetch(apiUrl);
        const data = await response.json();
        displayPhotos(data);
    } catch (error) {
        console.error('Fetch failed:', error);
        gallery.innerHTML = '<p style="text-align:center; width:100%;">Could not load images. Check your API key limit or internet connection.</p>';
    }
}

// --- 3. Build the DOM Elements ---
function displayPhotos(photos) {
    photos.forEach(photo => {
        const item = document.createElement('div');
        item.classList.add('gallery-item');

        const img = document.createElement('img');
        img.src = photo.urls.small; 
        img.alt = photo.alt_description || 'Gallery Image';
        img.loading = 'lazy'; 
        img.dataset.highres = photo.urls.full;

        item.appendChild(img);
        gallery.appendChild(item);
    });
}

// --- 4. Lightbox Logic ---
gallery.addEventListener('click', (e) => {
    if (e.target.tagName === 'IMG') {
        lightboxImg.src = e.target.dataset.highres || e.target.src; 
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden'; 
    }
});

closeBtn.addEventListener('click', closeLightbox);

lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
        closeLightbox();
    }
});

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto'; 
    setTimeout(() => { lightboxImg.src = ''; }, 300); 
}

// --- 5. Initialize ---
getPhotos();