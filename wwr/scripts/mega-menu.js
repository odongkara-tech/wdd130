document.addEventListener('DOMContentLoaded', () => {
    const utilityBar = document.querySelector('.utility-bar');
    const header = document.querySelector('header');
    if (document.querySelector('.mega-nav')) return;
    if (!utilityBar && !header) return;

    const megaNav = document.createElement('nav');
    megaNav.className = 'mega-nav';
    megaNav.setAttribute('aria-label', 'Adventure site navigation');
    megaNav.innerHTML = `
        <ul>
            <li class="mega-item"><a href="trips.html">Rafting</a><ul class="mega-dropdown">
                <li><a href="https://www.raftafrica.com/activities/grade-5-white-water-rafting/" target="_blank" rel="noopener noreferrer">Grade 5 White Water Rafting</a></li>
                <li><a href="https://www.raftafrica.com/activities/grade-3-full-day-rafting/" target="_blank" rel="noopener noreferrer">Grade 3 Full Day Rafting</a></li>
                <li><a href="https://www.raftafrica.com/activities/family-float/" target="_blank" rel="noopener noreferrer">Family Float</a></li>
                <li><a href="https://www.raftafrica.com/pages/faqs/" target="_blank" rel="noopener noreferrer">FAQs</a></li>
            </ul></li>
            <li class="mega-item"><a href="trips.html">Tubing</a><ul class="mega-dropdown">
                <li><a href="https://www.raftafrica.com/activities/flat-water-tubing-2/" target="_blank" rel="noopener noreferrer">Flat Water Tubing</a></li>
                <li><a href="https://www.raftafrica.com/activities/white-water-tubing/" target="_blank" rel="noopener noreferrer">White Water Tubing</a></li>
            </ul></li>
            <li class="mega-item"><a href="trips.html">Cruises</a><ul class="mega-dropdown">
                <li><a href="https://www.raftafrica.com/activities/nile-sunset-cruise/" target="_blank" rel="noopener noreferrer">Nile Sunset Cruise</a></li>
                <li><a href="https://www.raftafrica.com/activities/nile-lunch-cruise/" target="_blank" rel="noopener noreferrer">Nile Midday Cruise</a></li>
            </ul></li>
            <li class="mega-item"><a href="trips.html">Other Activities</a><ul class="mega-dropdown">
                <li><a href="https://www.raftafrica.com/pages/the-river-spa/" target="_blank" rel="noopener noreferrer">The River Spa</a></li>
                <li><a href="https://www.raftafrica.com/activities/mountain-biking-in-jinja/" target="_blank" rel="noopener noreferrer">Mountain Biking</a></li>
                <li><a href="https://www.raftafrica.com/activities/white-water-kayaking/" target="_blank" rel="noopener noreferrer">White Water Kayaking</a></li>
                <li><a href="https://www.raftafrica.com/activities/tandem-kayaking/" target="_blank" rel="noopener noreferrer">Tandem Kayaking</a></li>
                <li><a href="https://www.raftafrica.com/activities/nile-sup/" target="_blank" rel="noopener noreferrer">Nile SUP</a></li>
                <li><a href="https://www.raftafrica.com/activities/kayak-cruises/" target="_blank" rel="noopener noreferrer">Kayak Cruises</a></li>
            </ul></li>
            <li class="mega-item"><a href="trips.html">Accommodation</a><ul class="mega-dropdown">
                <li><a href="https://www.raftafrica.com/rooms/explorers-river-camp-accommodation-in-bujagali-jin/" target="_blank" rel="noopener noreferrer">River Camp</a></li>
                <li><a href="https://www.raftafrica.com/booking/" target="_blank" rel="noopener noreferrer">Accommodation Bookings</a></li>
            </ul></li>
            <li class="mega-item"><a href="trips.html">Offers</a></li>
            <li class="mega-item"><a href="about.html">Travel Guide</a><ul class="mega-dropdown">
                <li><a href="https://www.raftafrica.com/pages/getting-here/" target="_blank" rel="noopener noreferrer">Getting Here</a></li>
                <li><a href="https://www.raftafrica.com/pages/getting-around/" target="_blank" rel="noopener noreferrer">Getting Around</a></li>
                <li><a href="https://www.raftafrica.com/pages/little-travel-essentials/" target="_blank" rel="noopener noreferrer">Little Travel Essentials</a></li>
                <li><a href="https://www.raftafrica.com/pages/map-2/" target="_blank" rel="noopener noreferrer">Maps</a></li>
                <li><a href="https://www.google.com/maps/search/?api=1&query=USA" target="_blank" rel="noopener noreferrer">USA Map</a></li>
                <li><a href="https://www.google.com/maps/search/?api=1&query=123%20River%20Road%2C%20Adventure%20City%2C%20USA" target="_blank" rel="noopener noreferrer">Adventure City Map</a></li>
                <li><a href="https://www.raftafrica.com/galleries/#filter=*" target="_blank" rel="noopener noreferrer">Gallery</a></li>
                <li><a href="https://www.raftafrica.com/galleries/#filter=.video-gallery" target="_blank" rel="noopener noreferrer">Video Gallery</a></li>
                <li><a href="https://www.raftafrica.com/galleries/#filter=.image-gallery" target="_blank" rel="noopener noreferrer">Image Gallery</a></li>
            </ul></li>
            <li class="mega-item"><a href="about.html">About</a><ul class="mega-dropdown">
                <li><a href="https://www.raftafrica.com/pages/what-sets-us-apart/" target="_blank" rel="noopener noreferrer">What sets us apart?</a></li>
                <li><a href="https://www.raftafrica.com/pages/meet-the-team/" target="_blank" rel="noopener noreferrer">Meet the Team</a></li>
                <li><a href="https://www.raftafrica.com/pages/responsible-tourism/" target="_blank" rel="noopener noreferrer">Responsible Tourism</a></li>
                <li><a href="https://www.raftafrica.com/guestbook/" target="_blank" rel="noopener noreferrer">Reviews</a></li>
            </ul></li>
            <li><a href="trips.html">Rates</a></li>
            <li><a href="contact.html">Contact</a></li>
        </ul>`;

    (utilityBar || header).insertAdjacentElement('afterend', megaNav);
});
