/* TODO:
- responsive (redraw buttons)/mobile
- clouds
- moon phases/crescent? */

let stars = [];
let numStars = 10;
let fullGradientBackground = [];
let showMenus = true;
let clouds = [];

function preload() {
  // moonGif = loadImage("assets/moon_pixel.gif");

  // starSoundEffect = loadSound('assets/paper_mario_falling_star_sound_effect.wav');
  // starSoundEffect = loadSound('assets/terraria_mana_star_sound_effect.mp3');
  starSoundEffect = loadSound('assets/sounds/snd_fragment_retrieve-gristi.mp3');
  starSoundEffect.setVolume(0.2);

  // preloading music is slow so we load each on play
  // for (let i = 0; i < musicList.length; i++) {
  //   musicList[i].loadMusic();
  //   musicList[i].setupMusic();
  // }
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  for (let i = 0; i <= numStars; i++) {
    stars.push(new Star(random(0, width), random(0, height), 5));
  }
  describe('a light purple pink gradient background');
  describeElement('Star', `falling 5-pointed light yellow stars with a trail, 
  and small slowly fading and reappearing point stars on a colorful gradient background`);

  gradientSetup();

  shuffledMusicList = shuffle(Array.from(Array(musicList.length).keys()));
  currentTrack = musicList[shuffledMusicList[nowPlaying]];
  drawSoundButton();
  drawMusicButton();
  // drawMusicNextButton();
  // drawMusicTitle();
  drawHideMenusButton(width / 2 - 115, height / 2 - 5, "15px");
  genClouds();
//https://stackoverflow.com/questions/31776548/why-cant-javascript-play-audio-files-on-iphone-safari
  const soundEffect = new Audio();
  soundEffect.autoplay = true;

  // onClick of first interaction on page before I need the sounds
  // (This is a tiny MP3 file that is silent and extremely short - retrieved from
  // https://bigsoundbank.com and then modified)
  soundEffect.src = "data:audio/mpeg;base64,SUQzBAAAAAABEVRYWFgAAAAtAAADY29tbWVudABCaWdTb3VuZEJhbmsuY29tIC8gTGFTb25vdGhlcXVlLm9yZwBURU5DAAAAHQAAA1N3aXRjaCBQbHVzIMKpIE5DSCBTb2Z0d2FyZQBUSVQyAAAABgAAAzIyMzUAVFNTRQAAAA8AAANMYXZmNTcuODMuMTAwAAAAAAAAAAAAAAD/80DEAAAAA0gAAAAATEFNRTMuMTAwVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zQsRbAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zQMSkAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV";
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

function draw() {
  background(255);
  gradientBackground(fullGradientBackground);
  drawMoon();
  // drawClouds();
  for (let i = 0; i < stars.length; i++) {
    stars[i].drawStaticStar();
    stars[i].updateStaticStar();
    stars[i].moveStar();
  }

  // autoplay
  if (musicStatus && (currentTrack.loadedMusic != null) && (currentTrack.loadedMusic.isLoaded()) &&
    (floor(currentTrack.loadedMusic.currentTime()) == floor(currentTrack.loadedMusic.duration()))) {
    nextTrack();
    currentTrack.playMusic();
  }
}
