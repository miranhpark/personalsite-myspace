/* library for graphical elements
(moon, stars, etc.) */

// https://gorillasun.de/blog/perlin-noise-surface-textures-and-scrolling-tricks
// https://discourse.processing.org/t/help-creating-organic-looking-blobs/8777
function genClouds() {
    for (let i = 0; i < width; i += 100) {
        clouds[i] = [];
        for (let j = 0; j < height; j += 100) {
            clouds[i][j] = createVector(random(0, 1), random(0, 1), noise(i * 0.008, j * 0.008));
        }
    }
}

function drawClouds() {
    // https://editor.p5js.org/jackiezen/sketches/rJEziNOR
    let cloudColor = color(255);
    // cloudColor.setAlpha(128);
    // cloudColor.setAlpha(128 * sin(millis() / 5000));
    for (let i = 0; i < clouds.length; i += 100) {
        for (let j = 0; j < clouds[i].length; j += 100) {
            let v = clouds[i][j];
            if (v.z > 0.7) {
                push();
                let size = 3;
                let x = i + frameCount * v.x;
                let y = j;
                drawingContext.shadowBlur = 8;
                drawingContext.shadowColor = color(255);
                noStroke();
                fill(cloudColor);
                beginShape();
                arc(x, y, 25 * size, 20 * size, PI + TWO_PI, TWO_PI);
                arc(x + 10, y, 25 * size, 45 * size, PI + TWO_PI, TWO_PI);
                arc(x + 25, y, 25 * size, 35 * size, PI + TWO_PI, TWO_PI);
                arc(x + 40, y, 30 * size, 20 * size, PI + TWO_PI, TWO_PI);
                endShape(CLOSE);
                pop();
            }

        }
    }
}

function drawMoon() {
    noStroke();

    // // https://www.youtube.com/watch?v=iIWH3IUYHzM
    push();
    drawingContext.shadowBlur = 50;
    drawingContext.shadowColor = color(242, 232, 165);
    let moonColor = color(242, 232, 165);
    moonColor.setAlpha(128 + 128 * sin(millis() / 5000));
    fill(moonColor);
    circle(width * .75, height * .25, height / 6);
    describe('a light yellow circle, meant to represent the moon');
    pop();

    // tint(242, 232, 165, 150);
    // translate(width * .75, height * .1);
    // rotate(radians(45));
    // moonGif.resize(0, 300);
    // image(moonGif, width * .6, height * .1);
    // describe('a pastel pixel crescent moon');
}

// https://www.youtube.com/watch?v=TVAOipHXcy4
class Star {
    constructor(px, py, nStatic) {
        this.staticPos = [];
        this.staticSize = [];
        this.staticLifespan = [];
        this.staticDelta = [];
        this.sparkleChance = round(random());
        for (let i = 0; i < nStatic; i++) {
            this.staticPos.push(createVector(random(0, width), random(0, height)));
            this.staticSize.push(random(3, 7));
            this.staticLifespan.push(random(0, 255));
            this.staticDelta.push(-1);
        }
        this.staticColor = random([color(242, 232, 165, 100), color(242, 165, 198, 100),
        color(165, 189, 242, 100), color(165, 242, 180, 100)]);

        this.pos = createVector(px, py);
        this.starColor = color(242, 232, 165);
        this.outerRadius = random(8, 15);
        this.innerRadius = this.outerRadius - map(random(), 0, 1, 4, 5);
        this.rotate = map(random(), 0, 1, 1, 3);
        this.angle = 0;
    }

    drawStaticStar() {
        for (let i = 0; i < this.staticPos.length; i++) {
            // stroke(180, 146, 209, this.staticLifespan[i]);

            noStroke();
            fill(color(242, 232, 200, this.staticLifespan[i]));

            // let staticColor = this.staticColor;
            // staticColor.setAlpha(this.staticLifespan[i]);
            // fill(staticColor);

            circle(this.staticPos[i].x, this.staticPos[i].y, this.staticSize[i]);
        }
    }

    updateStaticStar() {
        for (let i = 0; i < this.staticPos.length; i++) {
            if (this.staticLifespan[i] < 10) {
                // move somewhere else
                this.staticPos[i] = createVector(random(0, width), random(0, height));
                this.staticLifespan[i] = 11;
                this.staticDelta[i] *= -1;
            } else if ((this.staticLifespan[i] >= 10) && (this.staticLifespan[i] < 60) &&
                this.sparkleChance && (this.staticDelta[i] === 1)) {
                stroke(this.staticColor);
                strokeWeight(3);
                let sparkleX = this.staticPos[i].x;
                let sparkleY = this.staticPos[i].y;
                let sparkleSize = this.staticLifespan[i] / 3;
                if (this.staticLifespan[i] < 30) {
                    line(sparkleX - sparkleSize, sparkleY, sparkleX + sparkleSize, sparkleY);
                    line(sparkleX, sparkleY - sparkleSize, sparkleX, sparkleY + sparkleSize);
                } else {
                    line(sparkleX - (20 - sparkleSize), sparkleY, sparkleX + (20 - sparkleSize), sparkleY);
                    line(sparkleX, sparkleY - (20 - sparkleSize), sparkleX, sparkleY + (20 - sparkleSize));
                }

                this.staticLifespan[i] += this.staticDelta[i];
            } else if (this.staticLifespan[i] >= 255) {
                this.staticLifespan[i] = 254;
                this.staticDelta[i] *= -1;
            } else {
                this.staticLifespan[i] += this.staticDelta[i];
            }
        }
    }

    drawFallingStar(xn, yn) {
        let rot = PI / 2 * 3;
        let step = PI / 5;
        let outerRadius = this.outerRadius;
        let innerRadius = this.innerRadius;

        let x, y, starX, starY;
        if (xn === undefined) {
            x = this.pos.x;
            y = this.pos.y;
            starX = this.pos.x;
            starX.Y = this.pos.y
        } else {
            x = xn;
            y = yn;
            starX = xn;
            starY = yn;
        }

        strokeWeight(2);
        stroke(200, 180, 220, 150);
        strokeJoin(ROUND);
        fill(this.starColor);
        angleMode(RADIANS);

        drawingContext.shadowBlur = 20;
        drawingContext.shadowColor = this.starColor;

        beginShape();
        for (let i = 0; i < 5; i++) {
            x = starX + cos(rot) * outerRadius;
            y = starY + sin(rot) * outerRadius;
            vertex(x, y);
            rot += step;

            x = starX + cos(rot) * innerRadius;
            y = starY + sin(rot) * innerRadius;
            vertex(x, y);
            rot += step;
        }
        vertex(x, y);
        endShape(CLOSE);
    }

    drawStarTrail(x, y) {
        push();
        noStroke();
        fill(color(242, 232, 165, 250))
        circle(x - this.outerRadius * 1, y - this.outerRadius * 1, this.innerRadius)
        fill(color(242, 232, 165, 200))
        circle(x - this.outerRadius * 2, y - this.outerRadius * 2, this.innerRadius)
        fill(color(242, 232, 165, 150))
        circle(x - this.outerRadius * 3, y - this.outerRadius * 3, this.innerRadius)
        fill(color(242, 232, 165, 100))
        circle(x - this.outerRadius * 4, y - this.outerRadius * 4, this.innerRadius)
        fill(color(242, 232, 165, 50))
        circle(x - this.outerRadius * 5, y - this.outerRadius * 5, this.innerRadius)
        pop();
    }

    moveStar() {
        push();
        angleMode(DEGREES);
        translate(this.pos.x, this.pos.y);
        this.drawStarTrail(0, 0);
        rotate(this.angle);

        this.drawFallingStar(0, 0);
        this.angle += this.rotate;

        this.pos.x += 1;
        this.pos.y += 1;
        if (this.pos.x > width) {
            this.pos.x = 0;
            // starSoundEffect.play();
        }
        if (this.pos.y > height) {
            this.pos.y = 0;
            if (soundEffectStatus) {
                starSoundEffect.play();
            }
        }
        pop();
    }
}