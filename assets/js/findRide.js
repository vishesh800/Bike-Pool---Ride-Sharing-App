// Mobile menu toggle
const mobileMenuButton = document.getElementById('mobile-menu-button');
const mobileMenu = document.getElementById('mobile-menu');

mobileMenuButton.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// Close mobile menu when clicking outside
document.addEventListener('click', (event) => {
    if (!mobileMenuButton.contains(event.target) && !mobileMenu.contains(event.target)) {
        mobileMenu.classList.add('hidden');
    }
});

// View toggle functionality
const listViewBtn = document.getElementById('list-view-btn');
const mapViewBtn = document.getElementById('map-view-btn');
const listView = document.getElementById('list-view');
const mapView = document.getElementById('map-view');

listViewBtn.addEventListener('click', () => {
    listView.classList.remove('hidden');
    mapView.classList.add('hidden');
    listViewBtn.classList.add('active');
    mapViewBtn.classList.remove('active');
});

mapViewBtn.addEventListener('click', () => {
    mapView.classList.remove('hidden');
    listView.classList.add('hidden');
    mapViewBtn.classList.add('active');
    listViewBtn.classList.remove('active');
});

// Distance slider functionality
const distanceSlider = document.getElementById('distance');
const distanceValue = document.getElementById('distance-value');

distanceSlider.addEventListener('input', () => {
    distanceValue.textContent = `${distanceSlider.value} km`;
});

// Filter checkbox styling
const filterCheckboxes = document.querySelectorAll('.filter-checkbox');

filterCheckboxes.forEach(checkbox => {
    checkbox.addEventListener('change', () => {
        const label = checkbox.nextElementSibling;
        if (checkbox.checked) {
            label.classList.add('bg-teal-500', 'text-white', 'border-teal-500');
        } else {
            label.classList.remove('bg-teal-500', 'text-white', 'border-teal-500');
        }
    });
});

// Search form submission
const searchForm = document.getElementById('search-form');

searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    // Here you would typically fetch results from a backend
    // For demo purposes, we're just showing the existing results
    // Uncomment the following to show "no results" state for demonstration
    // listView.classList.add('hidden');
    // mapView.classList.add('hidden');
    // document.getElementById('no-results').classList.remove('hidden');
});

// Map pin interaction
const mapPins = document.querySelectorAll('.map-pin');

mapPins.forEach(pin => {
    pin.addEventListener('click', () => {
        mapPins.forEach(p => p.classList.remove('active'));
        pin.classList.add('active');
    });
});

// Set current date as default for date input
const dateInput = document.getElementById('date');
const today = new Date();
const formattedDate = today.toISOString().split('T')[0];
dateInput.value = formattedDate; 