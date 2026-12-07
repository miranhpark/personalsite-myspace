/* sound effects and music library */

let soundEffectButton;
let soundEffectButtonText = 'sound on?: <span class="icon">\u{1f508}</span>';

let musicButton;
let musicButtonText = 'music on?: <span class="icon">\u{1f508}</span>';

let musicNextButton;
let musicNextButtonText = 'next track?: <span class="icon">\u{23ED}</span>';

let loadingDrawn;

let starSoundEffect;
let soundEffectStatus = false;

let musicTitle;
let musicStatus = false;

let nowPlaying = 0;
let currentTrack;
let shuffledMusicList = [];

// https://editor.p5js.org/didny/sketches/W2ZqC_RT
class MusicTrack {
    constructor(filename, title, link) {
        this.filename = filename;
        this.title = title;
        this.link = link;
        this.loadedMusic = null;
    }

    playMusic() {
        musicStatus = true;
        musicNextButton.hide();
        musicTitle.hide();
        if (this.loadedMusic == null) {
            if (showMenus) {
              drawLoading();
            }
            let playMusic = loadSound(this.filename, function () {
                playMusic.play();
                if (showMenus) {
                  drawMusicNextButton();
                  drawMusicTitle();
                  loadingDrawn.hide();
                }
            });
            this.loadedMusic = playMusic;
        } else {
            this.loadedMusic.play();
            drawMusicNextButton();
            drawMusicTitle();
        }
    }
}

let musicList = [
    new MusicTrack('assets/music/rosalinas_observatory.mp3',
        "Eric C 'Piano Man': Super Mario Galaxy - Rosalina's Observatory Piano (Waltz Variations)",
        'https://www.youtube.com/watch?v=K6jn04Qb0J4'),
    new MusicTrack('assets/music/howlsmovingcastle_original.mp3',
        "Joe Hisaishi: Howl's Moving Castle - Merry-Go-Round of Life",
        'https://www.youtube.com/watch?v=HMGetv40FkI'),
    new MusicTrack('assets/music/howlsmovingcastle_piano.mp3',
        "Joe Hisaishi: Howl's Moving Castle - Merry-Go-Round (Piano Solo Version)",
        'https://www.youtube.com/watch?v=X5YFZ5Xr3Js'),
    new MusicTrack('assets/music/ieatplantsforaliving_moving.mp3',
        "i eat plants for a living - moving",
        'https://www.youtube.com/watch?v=er2eopqs45s'),
    new MusicTrack('assets/music/undertale_fallendown.mp3',
        "Undertale - Fallen Down (Reprise)",
        'https://www.youtube.com/watch?v=cGBMTAGzWPs'),
    new MusicTrack('assets/music/undertale_fallendown_piano.mp3',
        "PSiMetronome: Undertale - Fallen Down / Reprise",
        'https://www.youtube.com/watch?v=tT6Lk7tqqdI'),
    new MusicTrack('assets/music/undertale_home.mp3',
        "Undertale - Home",
        "https://www.youtube.com/watch?v=5_E_y1AWAfc"),
    new MusicTrack('assets/music/undertale_home_piano.mp3',
        "mayful: Undertale - Home",
        'https://www.youtube.com/watch?v=yaQu6ILXC6k'),
    new MusicTrack('assets/music/undertale_shop.mp3',
        "Undertale - Shop",
        "https://www.youtube.com/watch?v=jCQ_5Gj6jlg"),
    new MusicTrack('assets/music/undertale_shop_piano.mp3',
        "Theishter: Undertale - Shop",
        'https://www.youtube.com/watch?v=zLLuoa9-Wss'),
    new MusicTrack('assets/music/botw_kassstheme.mp3',
        "The Legend of Zelda: Breath of The Wild - Kass's Theme",
        'https://www.youtube.com/watch?v=nqCNLb1Q26E'),
    new MusicTrack('assets/music/botw_kassstheme_piano.mp3',
        "Moisés Nieto: The Legend of Zelda: Breath of The Wild - Kass's Theme",
        'https://www.youtube.com/watch?v=BlA5HhJxZ8U'),
    new MusicTrack('assets/music/animalcrossing_clublol.mp3',
        "Pair Piano: Animal Crossing - Club LOL",
        'https://www.youtube.com/watch?v=vNTKdSpIA1k'),
    new MusicTrack('assets/music/animalcrossing_newleaf.mp3',
        "Pair Piano: Animal Crossing - New Leaf",
        'https://www.youtube.com/watch?v=vNTKdSpIA1k'),
    new MusicTrack('assets/music/animalcrossing_theroost_newleaf.mp3',
        "Animal Crossing - The Roost (New Leaf)",
        "https://www.youtube.com/watch?v=z2j6x-oxkAc"),
    new MusicTrack('assets/music/animalcrossing_theroost_newhorizons.mp3',
        "Animal Crossing - The Roost (New Horizons)",
        "https://www.youtube.com/watch?v=vm2h8K8Y83c"),
    new MusicTrack('assets/music/animalcrossing_wildworld.mp3',
        "Pair Piano: Animal Crossing - Wild World",
        "https://www.youtube.com/watch?v=I7G31t9TluE"),
    new MusicTrack('assets/music/sm64_piranhaplantlullaby.mp3',
        "Super Mario 64 - Piranha Plant Lullaby",
        "https://www.youtube.com/watch?v=4xqFVWqM-k4"),
    new MusicTrack('assets/music/sm64_piranhaplantlullaby_musicbox.mp3',
        "R3 Music Box: Super Mario 64 - Piranha Plant Lullaby",
        "https://www.youtube.com/watch?v=3JxUAEPj2Es"),
    new MusicTrack('assets/music/revolutionarygirlutena_sunlitgarden.mp3',
        "Revolutionary Girl Utena - The Sunlit Garden",
        'https://www.youtube.com/watch?v=mdzFVVAL3Pw'),
    new MusicTrack('assets/music/oot_greatfairysfountain.mp3',
        "The Legend of Zelda: Ocarina of Time - Great Fairy's Fountain",
        'https://www.youtube.com/watch?v=id0kbyKCG8c'),
    new MusicTrack('assets/music/oot_greatfairysfountain_piano.mp3',
        "Joe Jenkins: The Legend of Zelda: Ocarina of Time - Great Fairy's Fountain",
        'https://www.youtube.com/watch?v=w2QMPvHhLDw'),
    new MusicTrack('assets/music/ffx_servantsofthemountain_piano.mp3',
        "Piano Collections: Final Fantasy X - Servants of the Mountain",
        'https://www.youtube.com/watch?v=IsVt8MBYpzQ'),
    new MusicTrack('assets/music/rhythmheaven_gleeclub.mp3',
        "Rhythm Heaven - Glee Club",
        'https://www.youtube.com/watch?v=dywBN08fJNs')
];

function drawSoundButton() {
    if (soundEffectButton) {
        soundEffectButton.hide();
    }
    soundEffectButton = createButton(soundEffectButtonText);
    soundEffectButton.position(width / 2 - 100, height / 2 + 25);
    soundEffectButton.mouseClicked(soundEffectButtonClicked);
    soundEffectButton.style("border", "none");
    soundEffectButton.style("font-size", "15px");
    soundEffectButton.style("font-family", "Press Start 2P, cursive");
    soundEffectButton.style("background-color", "#FFFFFF00");
    describe("button for toggling sound effects on and off")
}

function soundEffectButtonClicked() {
    if (soundEffectStatus) {
        soundEffectButtonText = 'sound on?: <span class="icon">\u{1f508}</span>';
        soundEffectStatus = false;
    } else {
        soundEffectButtonText = 'sound off?: <span class="icon">\u{1f507}</span>';
        soundEffectStatus = true;
    }
    drawSoundButton();
}

function drawMusicButton() {
    if (musicButton) {
        musicButton.hide();
    }
    musicButton = createButton(musicButtonText);
    musicButton.position(width / 2 - 100, height / 2 + 55);
    musicButton.mouseClicked(musicButtonClicked);
    musicButton.style("border", "none");
    musicButton.style("font-size", "15px");
    musicButton.style("font-family", "Press Start 2P, cursive");
    musicButton.style("background-color", "#FFFFFF00");
    describe("button for toggling music on and off")
}

function musicButtonClicked() {
    if (musicStatus) {
        musicStatus = false;
        if (musicNextButton) {
            musicNextButton.hide();
        }
        if (musicTitle) {
            musicTitle.hide();
        }
        musicButtonText = 'music on?: <span class="icon">\u{1f508}</span>';
        currentTrack.loadedMusic.pause();
    } else {
        musicStatus = true;
        drawMusicNextButton();
        drawMusicTitle();
        musicButtonText = 'music off?: <span class="icon">\u{1f507}</span>';
        currentTrack.playMusic();
    }
    drawMusicButton();
}

function drawMusicNextButton() {
    if (musicNextButton) {
        musicNextButton.hide();
    }
    musicNextButton = createButton(musicNextButtonText);
    musicNextButton.position(width / 2 - 115, height / 2 + 90);
    musicNextButton.mouseClicked(musicNextButtonClicked);
    musicNextButton.style("border", "none");
    musicNextButton.style("font-size", "15px");
    musicNextButton.style("font-family", "Press Start 2P, cursive");
    musicNextButton.style("background-color", "#FFFFFF00");
    describe("button for going to the next music track")
}

function nextTrack() {
    nowPlaying = (nowPlaying + 1) % musicList.length;
    currentTrack = musicList[shuffledMusicList[nowPlaying]];
}

function musicNextButtonClicked() {
    if (musicStatus) {
        if (currentTrack.loadedMusic.isPlaying()) {
            currentTrack.loadedMusic.stop();
        }
        nextTrack();
        currentTrack.playMusic();
    }
}

function drawMusicTitle() {
    if (musicTitle) {
        musicTitle.hide();
    }
    musicTitle = createA(currentTrack.link, currentTrack.title, '_blank');
    musicTitle.position(width / 2 - 100, height / 2 + 125);
    describe("horizontally scrolling text of the music title")
}

function drawLoading() {
    let loadingText = 'loading...';
    loadingDrawn = createDiv(loadingText);
    loadingDrawn.position(width / 2 - 80, height / 2 + 95);
    loadingDrawn.class('loading');
}
