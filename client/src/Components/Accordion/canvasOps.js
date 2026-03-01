import { colors } from '#Theme'; 
const { light, primary, borderShadow, dark, faint } = colors; 

//vertical version, take continuous slices starting from w0, h0
let w0, h0, scale; 

let cardTopHeight = 52;

export function setCanvasDimensions(canvas, w, h) {
    canvas.style.width = `${w}px`;
    canvas.width = w;
    canvas.style.height = `${h}px`;
    canvas.height = h;
}

export function setBGImgOrigin(x, y, s = 1) {
    w0 = x; h0 = y; scale = 1/s; 
}

export function drawCardTop(canvas, circuitImg, index) {
    let c = canvas.getContext('2d')
    c.save()
    let { width: w, height: h } = canvas;
    cardTopHeight = h;
    let { pattern2 } = getPatterns(c, w);
    const bg1 = circuitImg.img;

    //draw Top BG
    //taking continuous, scaled slices of vertical image
    let sX = w0;
    let sY = h0 + index * h * scale;
    //version with scaling
    c.drawImage(bg1, sX, sY, w * scale, h * scale,
        0, 0, w, h);
    //version w/o scaling
    // c.drawImage(bg1, sX, sY, w, h,
    //     0, 0, w, h);

    //with overlaid gradient pattern filter
    c.fillStyle = pattern2;
    c.fillRect(0, 0, w, h);
    c.restore();
}

export function drawFixedFooter(canvas, circuitImg, index) {
    let c = canvas.getContext('2d')
    c.save()
    let { width: w, height: h } = canvas;
    let { pattern3, pattern4, pattern5, pattern6, pattern7, pattern8 } = getPatterns(c, w, h);
    c.clearRect(2, 0, w - 2, h);
    c.fillStyle = pattern7;
    c.fillRect(2, 0, w - 2, h);
    c.strokeStyle = pattern3;
    c.lineWidth = 18;
    //draw clipped footer bg
    path_4(c, w, h);
    c.save();
    c.lineTo(w, h);
    c.lineTo(0, h);
    c.closePath();
    c.clip();
    const bg1 = circuitImg.img;
    let sX = w0;
    //version with scaling
    let sY = h0 + ((index + 1) * cardTopHeight - h) * scale; //note difference here for where to start taking slice 
    c.drawImage(bg1, sX, sY, w * scale, h * scale,
        0, 0, w, h);
    c.fillStyle = pattern8;
    c.fillRect(0, 0, w, h);
    c.restore();

    path_4(c, w, h);
    c.stroke();
    c.save();
    //clip and draw inner stroke
    c.lineTo(w, 0);
    c.lineTo(0, 0);
    c.closePath();
    c.clip();
    //boundary containing arrow button 
    c.strokeStyle = pattern5;
    c.lineWidth = 18; //change later; 
    path_5(c, w, h)
    c.stroke();
    c.save();
    c.closePath()
    c.clip();
    //draws second layer of partial opacity inside button, makes a bit darker
    c.fillStyle = pattern7;
    c.fillRect(0, 0, w, h);
    c.strokeStyle = pattern3;
    path_5(c, w, h)
    c.stroke();
    c.restore();
    c.save();
    c.globalCompositeOperation = 'destination-out'
    c.lineWidth = 6;
    path_5(c, w, h)
    c.stroke();
    c.globalCompositeOperation = 'source-over'
    c.strokeStyle = pattern7
    c.stroke();
    c.restore();

    //resume
    c.strokeStyle = pattern4;
    path_4(c, w, h);
    c.stroke();
    //separate in-between
    c.restore();
    c.lineWidth = 6
    c.globalCompositeOperation = 'destination-out'
    path_4(c, w, h);
    c.stroke();
    c.globalCompositeOperation = 'source-over'
    c.strokeStyle = pattern7
    c.stroke();
    c.restore();

}

export function drawFixedHeadCanvas(canvas, circuitImg, index) {
    let c = canvas.getContext('2d')
    c.save()
    let { width: w, height: h } = canvas;
    c.clearRect(0, 0, w, h)

    let { pattern1, pattern2, pattern3, pattern4 } = getPatterns(c, w);
    c.lineWidth = 4;
    c.lineJoin = 'miter';
    drawClippedBG();

    function drawClippedBG() {
        const bg1 = circuitImg.img;
        c.save();
        //draw bottom shadow/gradient
        c.fillStyle = pattern1;
        c.fillRect(5, 48, w, 48);

        //draw Top BG
        path_1(c, w);
        c.clip();
        let sX = w0;
        let sY = h0 + index * cardTopHeight * scale;
        //version with scaling
        c.drawImage(bg1, sX, sY, w * scale, h * scale,
            0, 0, w, h);
        //with overlaid gradient pattern filter
        c.fillStyle = pattern2;
        c.fill();

        c.restore();
        c.lineWidth = 15;
        c.save();
        path_2(c, w);
        c.strokeStyle = pattern4;
        c.shadowColor = dark
        c.shadowOffsetY = 4;
        c.shadowOffsetX = 1;
        c.shadowBlur = 6;
        c.stroke();
        c.restore()

        c.save();
        path_1(c, w);
        c.clip();
        path_2(c, w);
        c.strokeStyle = pattern3
        c.stroke();
        c.restore();

        c.save()
        c.lineWidth = 5;
        // c.globalCompositeOperation = 'destination-out'; 
        c.strokeStyle = dark
        path_2(c, w);
        c.stroke();
    }

}

function getPatterns(c, w, h = 150) {
    let pattern1 = c.createLinearGradient(0, 48, 0, 96);
    pattern1.addColorStop(0, dark);
    // pattern1.addColorStop(0.4, dark);
    pattern1.addColorStop(0.8, 'transparent');

    let pattern2 = c.createLinearGradient(0, 0, w, 0);
    pattern2.addColorStop(0, dark);
    pattern2.addColorStop(0.15, dark);
    pattern2.addColorStop(0.5, faint);
    pattern2.addColorStop(1, 'transparent');

    // let edge = 2.5 / w; //for inset boxShadow blending
    let pattern3 = c.createLinearGradient(0, 0, w, 0);
    pattern3.addColorStop(0, borderShadow);
    pattern3.addColorStop(0.3, light);
    pattern3.addColorStop(0.9, light);
    pattern3.addColorStop(1, borderShadow);

    let pattern4 = c.createLinearGradient(0, 0, w, 0);
    pattern4.addColorStop(0, borderShadow);
    pattern4.addColorStop(0.3, primary);
    pattern4.addColorStop(0.8, primary);
    pattern4.addColorStop(1, borderShadow);

    let pattern5 = c.createLinearGradient(0, 80, 0, 0);
    pattern5.addColorStop(0, primary);
    pattern5.addColorStop(1, light);

    let pattern6 = c.createLinearGradient(0, 100, 0, 0);
    pattern6.addColorStop(0, primary);
    pattern6.addColorStop(0.3, light);

    let pattern7 = c.createLinearGradient(0, h, 0, 0);
    pattern7.addColorStop(0, dark);
    pattern7.addColorStop(1, 'transparent');

    let pattern8 = c.createLinearGradient(0, h, .25 * w, 0);
    // let pattern8 = c.createRadialGradient(0, h, .15 * w, 0, h, w); 
    //mirrors gradient from below up into footer canvas
    pattern8.addColorStop(0, dark);
    pattern8.addColorStop(0.15, dark);
    pattern8.addColorStop(0.5, faint);
    pattern8.addColorStop(0.7, 'transparent');
    // pattern8.addColorStop(0, dark);
    // pattern8.addColorStop(0.5, faint);
    // pattern8.addColorStop(0.5, 'green');

    return { pattern1, pattern2, pattern3, pattern4, pattern5, pattern6, pattern7, pattern8 }
}

function path_1(c, w) {
    c.beginPath()
    c.moveTo(30, 0);
    c.arcTo(w, 0, w, 54, 30);
    c.lineTo(w, 54);
    c.lineTo(Math.floor(.84 * w), 54);
    c.lineTo(Math.floor(.76 * w), 78);
    c.lineTo(Math.floor(.68 * w), 54);
    c.lineTo(0, 54);
    c.arcTo(0, 0, 30, 0, 30);
    c.closePath();
}

function path_2(c, w) {
    c.beginPath();
    c.moveTo(0, 54);
    c.lineTo(Math.floor(.68 * w), 54);
    c.lineTo(Math.floor(.76 * w), 78);
    c.lineTo(Math.floor(.84 * w), 54);
    c.lineTo(w, 54);
}

function path_3(c, w) {
    c.beginPath()
    c.moveTo(0, 57);
    c.lineTo(Math.floor(.68 * w), 57);
    c.lineTo(Math.floor(.76 * w), 81);
    c.lineTo(Math.floor(.84 * w), 57);
    c.lineTo(w, 57);
}

function path_4(c, w, h) {
    const p1 = { x: -10, y: 12 }
    const control1 = { x: 80, y: 36 }
    const control2 = { x: Math.floor(.2 * w), y: Math.floor(.8 * h) }
    const p2 = { x: Math.floor(.5 * w), y: Math.floor(.8 * h) }
    const control3 = { x: Math.floor(.8 * w), y: Math.floor(.8 * h) }
    const control4 = { x: w - 80, y: 36 }
    const p3 = { x: w + 10, y: 12 }
    c.beginPath()
    c.moveTo(p1.x, p1.y);
    c.bezierCurveTo(control1.x, control1.y, control2.x, control2.y, p2.x, p2.y);
    c.bezierCurveTo(control3.x, control3.y, control4.x, control4.y, p3.x, p3.y);
}

function path_5(c, w, h) {
    const p1 = { x: .35 * w, y: h };
    const p2 = { x: .5 * w, y: .2 * h };
    const p3 = { x: .65 * w, y: h };
    const control1 = { x: .4 * w, y: .5 * h }
    const control2 = { x: .3 * w, y: .5 * h }
    const control3 = { x: .7 * w, y: .5 * h }
    const control4 = { x: .6 * w, y: .5 * h }
    c.beginPath()
    c.moveTo(p1.x, p1.y);
    c.bezierCurveTo(control1.x, control1.y, control2.x, control2.y, p2.x, p2.y)
    c.bezierCurveTo(control3.x, control3.y, control4.x, control4.y, p3.x, p3.y)
}