/* -----------------------------------------------------------
   DATA: EVENTS ARRAY
----------------------------------------------------------- */
const eventsData = [
    {
        id: 1,
        title: "Annual Renaissance Art Gala",
        date: "March 15, 2025",
        shortDesc: "A night celebrating classical art and modern interpretations by our senior students.",
        fullDesc: "The Annual Renaissance Art Gala is Northview College's most prestigious artistic gathering. Join us for an evening of elegance as we showcase final year projects from the Fine Arts department. The event will feature live classical music, a walk-through gallery, and guest speakers from the National Art Institute. Dress code is formal.",
        // SWITCHED TO PEXELS (High Stability)
        image: "https://images.pexels.com/photos/20967/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
        location: "Grand Hall, West Wing"
    },
    {
        id: 2,
        title: "Future of AI Symposium",
        date: "April 02, 2025",
        shortDesc: "Leading tech experts discuss the ethical and practical future of Artificial Intelligence.",
        fullDesc: "Join industry leaders and academic pioneers for a deep dive into Artificial Intelligence. Topics will include machine learning ethics, AI in healthcare, and the future of automation. This symposium includes panel discussions, Q&A sessions, and networking opportunities for Computer Science students.",
        // This one was working, but updated to a cleaner link just in case
        image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        location: "Tech Innovation Center, Room 304"
    },
    {
        id: 3,
        title: "Spring Symphony Orchestra",
        date: "April 20, 2025",
        shortDesc: "Experience the moving compositions of Mozart and Beethoven performed by our orchestra.",
        fullDesc: "Northview College's Symphony Orchestra presents 'Spring Awakening', a concert dedicated to the masters of classical music. The performance will conclude with a modern composition written by our very own Music Theory professor. Tickets are required for entry.",
        // SWITCHED TO PEXELS (High Stability)
        image: "https://images.pexels.com/photos/462510/pexels-photo-462510.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
        location: "Northview Auditorium"
    },
    {
        id: 4,
        title: "Alumni Networking Night",
        date: "May 10, 2025",
        shortDesc: "Connect with successful graduates across various industries.",
        fullDesc: "Build your professional network at our Alumni Networking Night. Graduates from the past 20 years will be attending to offer mentorship, career advice, and potential internship opportunities. Light refreshments and drinks will be served.",
        image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        location: "Student Union Rooftop"
    },
    {
        id: 5,
        title: "Architecture & Design Showcase",
        date: "May 25, 2025",
        shortDesc: "Exploring sustainable urban planning and modern architectural trends.",
        fullDesc: "Walk through scale models and 3D renderings of sustainable cities designed by our Architecture seniors. This showcase highlights eco-friendly materials and smart-city integration.",
        image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        location: "Design Studio A"
    },
    {
        id: 6,
        title: "Global Business Summit",
        date: "June 05, 2025",
        shortDesc: "International trade strategies in a post-digital economy.",
        fullDesc: "The Business Administration faculty hosts a summit focusing on global markets. Keynote speakers include CEOs from Fortune 500 companies. This is a mandatory event for MBA students.",
        image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        location: "Business School Conference Hall"
    }
];

/* -----------------------------------------------------------
   NAVIGATION LOGIC (SPA BEHAVIOR)
----------------------------------------------------------- */
function navigateTo(targetId) {
    // 1. Hide all sections
    const sections = document.querySelectorAll('.page-section');
    sections.forEach(sec => {
        sec.classList.remove('active-section');
        if(sec.id === 'home') sec.style.display = 'none'; 
        else sec.style.display = 'none';
    });

    // 2. Show target section
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
        targetSection.classList.add('active-section');
        if(targetId === 'home') targetSection.style.display = 'flex';
        else targetSection.style.display = 'block';
    }

    // 3. Update Nav Link Active State
    const navLinks = document.querySelectorAll('.nav-item');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-target') === targetId) {
            link.classList.add('active');
        }
    });

    // 4. Scroll to top
    window.scrollTo(0, 0);
}

/* -----------------------------------------------------------
   EVENT LISTENERS
----------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
    
    // Init Navigation Clicks
    const links = document.querySelectorAll('.nav-item');
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = link.getAttribute('data-target');
            navigateTo(target);
        });
    });

    // Render Events List
    renderEvents();
});

/* -----------------------------------------------------------
   DYNAMIC RENDER FUNCTIONS
----------------------------------------------------------- */
function renderEvents() {
    const container = document.getElementById('events-container');
    container.innerHTML = ''; // Clear existing

    eventsData.forEach(event => {
        const card = document.createElement('div');
        card.className = 'event-card';
        card.innerHTML = `
            <img src="${event.image}" alt="${event.title}" class="event-image">
            <div class="event-info">
                <span class="event-date">${event.date}</span>
                <h3 class="event-title">${event.title}</h3>
                <p class="event-desc">${event.shortDesc}</p>
                <button class="view-btn" onclick="openEventDetails(${event.id})">View Details</button>
            </div>
        `;
        container.appendChild(card);
    });
}

function openEventDetails(eventId) {
    // 1. Find the event data
    const event = eventsData.find(e => e.id === eventId);
    
    if (!event) return;

    // 2. Populate the Details Section
    const detailsContainer = document.getElementById('details-content');
    
    detailsContainer.innerHTML = `
        <img src="${event.image}" alt="${event.title}" class="details-img">
        <div class="details-text">
            <h1 style="font-family: var(--font-heading); font-size: 2.5rem; margin-bottom: 1rem;">${event.title}</h1>
            <div class="details-meta">
                <span class="meta-item">📅 ${event.date}</span>
                <span class="meta-item">📍 ${event.location}</span>
            </div>
            <p style="font-size: 1.1rem; color: #ddd; line-height: 1.8;">${event.fullDesc}</p>
            
            <button class="cta-button" style="margin-top: 2rem;" onclick="registerForEvent('${event.title}')">Register for Event</button>
        </div>
    `;

    // 3. Switch View
    navigateTo('event-details');
}

/* -----------------------------------------------------------
   INTERACTION MESSAGES
----------------------------------------------------------- */

function registerForEvent(eventName) {
    alert(`Registration Success!\n\nYou have successfully registered for: ${eventName}.\nA confirmation email has been sent.`);
}

function applyForAdmission() {
    alert("Application Started!\n\nThank you for choosing Northview College. You will be redirected to the application portal shortly.");
}