
// ui manager for the machine simulation

const arcade_screen = document.getElementById('arcade-screen');
const coin_btn = document.getElementById('insert-coin-btn');

const projects_data = [
    {
        id: 'gravsteroid',
        title: 'GravSteroid',
        floppy_img: 'assets/img/gravsteroid-sticker.png',
        description: 'A 2D space simulation focusing on low-gravity physics and thruster control.',
        tech: 'Pygame, Python, Physics Engine v1.2',
        links: {github: '#', play: '#'}
    },
    {
        id: 'wizard', 
        title: 'Wizard Exorcist',
        floppy_img: 'assets/img/wizard-sticker.png',
        description: 'A small dungeon crawler',
        tech: 'Pygame, Custom particle math',
        links: { github: '#', play: '#'}
    }
];


const screens = {
    boot: () => `
        <div class="boot-screen">
            <h1 class="blink" style="color:var(--neon-green)"> READY PLAYER HADES </h1>
            <p style="margin-top:20px; font-size:0.8rem"> INSERT COIN BELOW TO START </p>
        </div>
    `,

    loading: () => `
        <div class="loading-screen" style="text-align:center;">
            <h1 style="color:var(--neon-cyan); text-shadow: 0 0 10px var(--neon-cyan)"> DEV_ARCADE: HADES </h1>
            <p class="blink" style="margin-top:20px;"> LOADING... </p>
            <div class="progress-bar-container" style="width:200px; height:10px; border:2px solid #fff; margin:20px auto;">
                <div class="progress-fill" style="width:0%; height:100%; background:var(--neon-green); transition: width 0.1s linear;"></div>
            </div>
        </div>
    `,

    main_menu: () => `
    <div class="main-menu" style="text-align:left; width:80%;">
        <h2 style="color:var(--neon-magenta); margin-bottom:30px;"> SYSTEM_MENU v1.0 </h2>
        <ul class="menu-list" style="list-style:none;">
            <li class="menu-item active" data-action="about">&gt; ABOUT PLAYER </li>
            <li class="menu-item" data-action="projects">&gt; PROJECTS </li>
            <li class="menu-item" data-action="contact">&gt; CONTACT </li>
        </ul>
    </div>
    `,

    projects: () => `
    <div class="projects-browser" style="width:100%; height:100%; display:flex; flex-direction:column; justify-content:space-between; align-items:center;">
        <h2 style="color:var(--neon-green); margin-top:10px;"> PROJECTS </h2>
        <!-- Floppy disk slider area --> 
        <div class="floppy-slider-container" style="display: flex; align-items: center; gap:20px; flex:1;">
            <button class="nav-btn left-btn" style=" background: none; border:none; color: #fff; font-family: var(--font-pixel); font-size:1.5rem; cursor:pointer;">&lt; </button>

            <div class="floppy-viewport" style="width:250px; height:250px; overflow:hidden; position:relative;">
                <div class="floppy-tape" style="display: flex; transition: transform 0.3s ease">
                    <!-- inject floppy disk -->
                </div>
            </div>

            <button class="nav-btn right-btn" style="background: none; border:none; color: #fff; font-family:var(--font-pixel); font-size:1.5rem; cursor:pointer;">&gt; </button>
        </div>

        <p class="blink" style="font-size: 0.8rem; margin-bottom: 10px;"> [PRESS ENTER OR CLICK TO SELECT] </p>
    </div>`
};


function setScreen(screen_name) {
    if (screens[screen_name]) {
        arcade_screen.innerHTML = screens[screen_name]();
        handleScreenInit(screen_name);
    }
}

function handleScreenInit(screen_name) {
    if (screen_name === 'loading') {
        simulateLoading();
    } else if (screen_name === 'projects') {
        initProjectsBrowser();
    }
}

function simulateLoading() {
    const fill = document.querySelector('.progress-fill');
    let progress = 0;
    const interval = setInterval(() => {
        progress += 5;
        if (fill) fill.style.width = `${progress}%`;
        if (progress >= 100) {
            clearInterval(interval);
            setScreen('main_menu');
        }
    }, 50);
}
function initProjectsBrowser() {
    const tape = document.querySelector('.floppy-tape');
    const leftBtn = document.querySelector('.left-btn');
    const rightBtn = document.querySelector('.right-btn');

    let current_index = 0;

    projects_data.forEach(proj => {
        const floppyHtml = `
        <div class="floppy-disk" data-project-id="${proj.id}" style="min-width:250px; height:250px; background: #444; border-radius: 10px; padding: 15px; display:flex; flex-direction:column; border: 3px solid #222; box-shadow: inset 0 0 10px rgba(0,0,0,0.5);">
            <div class="floppy-label" style="background: #fff; color: #000; height: 100px; padding: 10px; font-size: 0.7rem; border-radius: 3px;">
                <h3 style="font-size: 0.8rem">${proj.title}</h3>
                <p style="font-size: 0.6rem; margin-top:5px; line-height:1.2;">${proj.tech}</p>
            </div>
            <div class="floppy-shutter" style="background: #888; flex:1; margin-top: 10px; border-radius: 3px; position: relative;">
                <div style="width: 10px; height: 60%; background: #222; position: absolute; top: 20%; left:20%;"></div>
            </div>
        </div>
        `;
        tape.innerHTML += floppyHtml;
    });

    function updateSlider() {
        tape.style.transform = `translateX(-${current_index * 250}px)`
    }

    leftBtn.addEventListener('click', () => {
        if (current_index > 0) {
            current_index--;
            updateSlider();
        }
    });

    rightBtn.addEventListener('click', () => {
        if (current_index < projects_data.length -1) {
            current_index++;
            updateSlider();
        }
    });
    
    updateSlider();
}

coin_btn.addEventListener('click', () => {
    setScreen('loading');
    // for sound effects 
});

setScreen('boot');
