document.addEventListener('DOMContentLoaded', function() {
    // Initialize AOS
    AOS.init({
        duration: 1000,
        once: true,
    });

    // Mobile menu toggle
    const menuBtn = document.querySelector('.menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (menuBtn) {
        menuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            menuBtn.classList.toggle('active');
        });
    }

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Hall of Fame data
    const achievements = [
        {
            name: 'NASA',
            logo: 'https://www.nasa.gov/wp-content/themes/nasa/assets/images/nasa-logo.svg',
            url: 'https://bugcrowd.com/engagements/nasa-vdp/hall_of_fames'
        },
        {
            name: 'UNESCO',
            logo: 'https://iili.io/3nRhFEX.png',
            url: 'https://www.unesco.org/en/vulnerability-disclosure'
        },
        {
            name: 'WHO',
            logo: 'https://www.who.int/images/default-source/infographics/who-emblem.png',
            url: 'https://www.who.int/about/cybersecurity/vulnerability-hall-of-fame/ethical-hacker-list'
        },
        {
            name: 'Bayer',
            logo: 'https://www.bayer.com/themes/custom/bayer_cpa/logo.svg',
            url: 'https://www.bayer.com/en/cybersecurity-hall-of-fame'
        },
        {
            name: 'BASF',
            logo: 'https://iili.io/3nAdvRe.png',
            url: 'https://www.basf.com/global/en/legal/responsible-disclosure-statement'
        }
        
    ];

    const allAchievements = [
        ...achievements,
     
        {
            name: 'GEA',
            logo: 'https://iili.io/3nA6yJV.png',
            url: 'https://www.gea.com/en/company/about-us/information-security/products/responsible-disclosure-of-security-issues/hall-of-fame/'
        },
        {
            name: 'Tazapay',
            logo: 'https://iili.io/3nRks9e.png',
            url: 'https://tazapay.com/responsible-disclosure'
        },
        {
            name: 'Marel',
            logo: 'https://iili.io/3nAJha1.png',
            url: 'https://marel.com/en/responsible-disclosure/'
        },
        {
            name: 'CIN7',
            logo: 'https://iili.io/3nAT3Gt.png',
            url: 'https://www.cin7.com/responsible-disclosure-statement/'
        },
        {
            name: 'Nordnet',
            logo: 'https://iili.io/3nASTzJ.png',
            url: 'https://www.nordnet.se/security-disclosure/hall-of-fame'
        },
        {
            name: 'Justcall',
            logo: 'https://iili.io/3nAgyJI.png',
            url: 'https://justcall.io/security/hall-of-fame/'
        },
        {
            name: 'Shippit',
            logo: 'https://iili.io/3nAUrjs.png',
            url: 'https://www.shippit.com/responsible-security-disclosure'
        },
        {
            name: 'NTUC Enterprise',
            logo: 'https://iili.io/3nALYrJ.png',
            url: 'https://www.ntucenterprise.sg/contactus/vulnerability-disclosure-programme/'
        },
        {
            name: 'CYSO',
            logo: 'https://iili.io/3nA20qQ.png',
            url: 'https://cyso.com/en/legal/responsible-disclosure/'
        },
        {
            name: 'Utrecht University',
            logo: 'https://iili.io/3nAs7Hl.png',
            url: 'https://www.uu.nl/en/organisation/information-and-technology-services-its/hall-of-fame-responsible-disclosure'
        },
        {
            name: 'Australian Cricket',
            logo: 'https://iili.io/3n7fg2f.jpg',
            url: 'https://www.cricket.com.au/vulnerability-disclosure-program/'
        },
        {
            name: 'Drexel University',
            logo: 'https://iili.io/3nA4nEv.png',
            url: 'https://drexel.edu/it/security/services-processes/bug-bounty/'
        },
        {
            name: 'SILFO',
            logo: 'https://iili.io/3n7obef.png',
            url: 'https://www.silfo.nl/responsible-disclosure-2/'
        },
        {
            name: 'Life.Church',
            logo: 'https://iili.io/3nRjDOv.jpg',
            url: 'https://www.life.church/vulnerability-disclosure-program/'
        },
        {
            name: 'Sensfrx',
            logo: 'https://iili.io/fRPb5Pe.png',
            url: 'https://sensfrx.ai/hall-of-fame'
        },
        {
            name: 'quotas',
            logo: 'https://quotas.de/en/wp-content/themes/quotas/images/header/quotas_logo.png',
            url: 'https://quotas.de/en/acknowledgments/'
        },
        {
            name: 'Whir',
            logo: 'https://www.getwhir.com/images/apple-branded-email-logo.png',
            url: 'https://www.getwhir.com/acknowledgments'
        },
        {
            name: 'Tuva',
            logo: 'data:image/svg+xml,%3c?xml%20version=%271.0%27%20encoding=%27utf-8%27?%3e%3c!--%20Generator:%20Adobe%20Illustrator%2016.0.0,%20SVG%20Export%20Plug-In%20.%20SVG%20Version:%206.00%20Build%200)%20--%3e%3c!DOCTYPE%20svg%20PUBLIC%20%27-//W3C//DTD%20SVG%201.1//EN%27%20%27http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd%27%3e%3csvg%20version=%271.1%27%20id=%27Layer_1%27%20xmlns=%27http://www.w3.org/2000/svg%27%20xmlns:xlink=%27http://www.w3.org/1999/xlink%27%20x=%270px%27%20y=%270px%27%20width=%27250px%27%20height=%2797.656px%27%20viewBox=%270%200%20250%2097.656%27%20enable-background=%27new%200%200%20250%2097.656%27%20xml:space=%27preserve%27%3e%3cg%3e%3cpath%20fill-rule=%27evenodd%27%20clip-rule=%27evenodd%27%20fill=%27%23FEC905%27%20d=%27M189.21,3.577c-0.145,0.007-0.625,0.021-1.103,0.06%20c-0.237,0.018-0.473,0.072-0.706,0.123c-4.437,0.975-7.467,3.61-8.791,7.933c-1.339,4.372-0.266,8.292,2.925,11.574%20c0.478,0.491,0.548,0.831,0.279,1.43c-6.875,15.282-13.739,30.568-20.574,45.867c-0.324,0.724-0.697,0.793-1.371,0.649%20c-1.381-0.294-2.797-0.337-4.16,0.019c-0.951,0.249-1.321-0.077-1.702-0.9c-3.981-8.619-7.991-17.225-12.031-25.817%20c-0.386-0.82-0.4-1.317,0.264-2.058c3.606-4.026,3.891-9.916,0.794-14.279c-3.095-4.36-8.812-6.019-13.753-3.992%20c-5.168,2.121-8.024,7.511-6.929,13.074c1.029,5.227,5.822,9.106,11.308,9.044c1.08-0.012,1.591,0.304,2.045,1.291%20c4.134,8.989,8.323,17.953,12.522,26.912c0.323,0.688,0.326,1.177-0.112,1.836c-1.247,1.873-1.812,3.965-1.8,6.231%20c0.029,4.938,3.083,9.229,7.774,10.848c4.582,1.581,9.708,0.085,12.73-3.716c3.054-3.84,3.378-9.257,0.699-13.32%20c-0.566-0.859-0.543-1.493-0.14-2.387c6.966-15.458,13.901-30.931,20.824-46.408c0.305-0.681,0.595-0.998,1.455-1.016%20c6.612-0.135,11.507-5.243,11.423-11.814C201,8.513,195.894,3.562,189.21,3.577z%20M133.543,39.335%20c-2.461-0.04-4.426-2.119-4.356-4.61c0.07-2.521,2.083-4.408,4.611-4.326c2.438,0.079,4.377,2.106,4.327,4.523%20C138.074,37.39,136.013,39.375,133.543,39.335z%20M157.64,86.986c-2.427-0.086-4.364-2.122-4.319-4.539%20c0.046-2.437,2.187-4.503,4.59-4.429c2.469,0.076,4.415,2.151,4.349,4.638C162.193,85.154,160.143,87.076,157.64,86.986z%20M189.637,19.531c-2.469,0.022-4.51-2.005-4.506-4.474c0.003-2.438,1.962-4.445,4.375-4.483c2.451-0.039,4.538,1.976,4.577,4.418%20C194.122,17.456,192.111,19.509,189.637,19.531z%27/%3e%3cpath%20fill=%27%23FFFFFF%27%20d=%27M67.964,3.577H3.298v7.333H31.89c0.026,0.036,0.075,83.169,0.075,83.169h7.333V10.911h28.667V3.577z%27/%3e%3cpath%20fill=%27%23FFFFFF%27%20d=%27M114.644,34.859h-7.166c0,0-0.004,28.123-0.007,32.16c0,1.117-0.046,2.227-0.208,3.343%20c-1.356,9.377-10.151,17.723-21.521,16.514c-9.67-1.028-17.461-9.342-17.422-19.63c0.019-4.998,0-32.387,0-32.387h-7.009%20c0,0,0.021,29.737,0.017,31.625c-0.006,2.08,0.105,4.137,0.489,6.195c2.65,14.189,17.4,23.961,31.464,20.807%20c12.448-2.792,20.907-12.8,21.229-25.725c0.058-2.313,0.085-4.627,0.105-6.941h0.029V34.859z%27/%3e%3cpath%20fill-rule=%27evenodd%27%20clip-rule=%27evenodd%27%20fill=%27%23FFFFFF%27%20d=%27M246.702,34.859h-7.008c0,0-0.01,10.073-0.01,11.097%20c-12.379-15.249-33.22-13.818-44.235-2.79c-11.075,11.088-11.768,28.986-1.409,40.625c5.379,6.043,12.148,9.476,20.197,9.96%20c10.235,0.617,18.664-3.264,25.447-11.321c0,0.677,0.01,11.407,0.01,11.407h7.008V34.859z%20M216.188,86.731%20c-12.435-0.038-22.475-10.135-22.421-22.55c0.054-12.44,10.162-22.496,22.557-22.438c12.429,0.058,22.479,10.169,22.432,22.57%20C238.708,76.75,228.622,86.769,216.188,86.731z%27/%3e%3c/g%3e%3c/svg%3e',
            url: 'https://tuvalabs.com/security/whitehat'
        },
        {
            name: 'Kickbacks',
            logo: 'https://iili.io/oIUqnx1.jpg',
            url: 'https://kickbacks.ai/security-acknowledgements'
        }
        
    ];

    // Populate achievements grid with featured achievements
    const achievementsGrid = document.getElementById('achievementsGrid');
    achievements.forEach(achievement => {
        const card = document.createElement('div');
        card.className = 'achievement-card';
        card.setAttribute('data-aos', 'fade-up');
        
        card.innerHTML = `
            <a href="${achievement.url}" target="_blank" rel="noopener noreferrer">
                <img src="${achievement.logo}" alt="${achievement.name} logo">
                <h3>${achievement.name}</h3>
            </a>
        `;
        
        achievementsGrid.appendChild(card);
    });

    // Modal functionality
    const modal = document.getElementById('achievementsModal');
    const viewMoreBtn = document.getElementById('viewMoreBtn');
    const closeModal = document.querySelector('.close-modal');
    const modalGrid = document.getElementById('modalGrid');

    // Populate modal grid with all achievements
    allAchievements.forEach(achievement => {
        const card = document.createElement('div');
        card.className = 'achievement-card';
        
        card.innerHTML = `
            <a href="${achievement.url}" target="_blank" rel="noopener noreferrer">
                <img src="${achievement.logo}" alt="${achievement.name} logo">
                <h3>${achievement.name}</h3>
            </a>
        `;
        
        modalGrid.appendChild(card);
    });

    viewMoreBtn.addEventListener('click', () => {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    });

    closeModal.addEventListener('click', () => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // Navbar scroll effect
    let lastScroll = 0;
    const header = document.querySelector('header');

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll <= 0) {
            header.classList.remove('scroll-up');
            return;
        }

        if (currentScroll > lastScroll && !header.classList.contains('scroll-down')) {
            header.classList.remove('scroll-up');
            header.classList.add('scroll-down');
        } else if (currentScroll < lastScroll && header.classList.contains('scroll-down')) {
            header.classList.remove('scroll-down');
            header.classList.add('scroll-up');
        }
        lastScroll = currentScroll;
    });
});
