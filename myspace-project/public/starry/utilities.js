/* utility functions for rendering background and menus */
let hideMenusButton;
let hideMenusButtonText = 'hide menus?: <span class="icon">\u{1F31F}</span>';

function gradientSetup() {
    let periwinkle = color(85, 85, 194);
    let pink = color(208, 146, 209);
    let orange = color(255, 185, 85);
    // let yellow = color(245, 209, 81);
    let blue = color(48, 140, 255);
    let deepBlue = color(8, 25, 117);
    // let bgColors = [periwinkle, pink, orange, yellow, blue, periwinkle];
    let bgColors = [pink, periwinkle, deepBlue, blue, orange, pink];

    for (let i = 0; i < (bgColors.length - 1); i++) {
        for (let j = 0; j < height; j++) {
            let n = map(j, 0, height, 0, 1);
            fullGradientBackground.push(lerpColor(bgColors[i], bgColors[i + 1], n));
        }
    }
}

function gradientBackground(gradient) {
    // https://editor.p5js.org/Jaemi13/sketches/gAS-FB5Sx
    for (let y = 0; y < height; y++) {
        stroke(gradient[y]);
        line(0, y, width, y);
    }
    let firstColor = fullGradientBackground.shift();
    fullGradientBackground.push(firstColor);

}

function drawHideMenusButton(posX, posY) {
    hideMenusButton = createButton(hideMenusButtonText);
    hideMenusButton.position(posX, posY);
    hideMenusButton.mouseClicked(hideMenusButtonClicked);
    hideMenusButton.style("border", "none");
    hideMenusButton.style("font-size", "15px");
    hideMenusButton.style("font-family", "Press Start 2P, cursive");
    hideMenusButton.style("background-color", "#FFFFFF00");
    describe("button for hiding menus")
}

function hideMenusButtonClicked() {
    if (showMenus) {
        showMenus = false;
        soundEffectButton.remove();
        musicButton.remove();
        if (musicNextButton) {
            musicNextButton.remove();
        }
        if (musicTitle) {
            musicTitle.remove();
        }
        hideMenusButton.remove();
        hideMenusButtonText = '<span class="icon-large">\u{1F31F}</span>';
        drawHideMenusButton(width / 2 - 35, height - (height / 10));
    } else {
        showMenus = true;
        drawSoundButton();
        drawMusicButton();
        if (musicStatus) {
            drawMusicNextButton();
            drawMusicTitle();
        }
        hideMenusButton.remove();
        hideMenusButtonText = 'hide menus?: <span class="icon">\u{1F31F}</span>';
        drawHideMenusButton(width / 2 - 115, height / 2 - 5);
    }
}
