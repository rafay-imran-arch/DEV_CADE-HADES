
// ui manager for the machine simulation

const aracde_screen = document.getElementById('arcade-screen')
const coin_btn = document.getElementById('insert-coin-btn')

const projects_data = [
    {
        id: 'gravsteroid',
        title: 'GravSteroid',
        floppy_img: 'assets/img/gravsteroid-sticker.png',
        description: 'A 2D space simulatoin focusing on low-gravity physics and thruster control.',
        tech: 'Pygame, Python, Physics Engine v1.2',
        links: {githib: '#', play: '#'}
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


