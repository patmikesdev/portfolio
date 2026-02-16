
export default function drawHome() {
    let contentHeight = document.getElementById('homeBlurb').getBoundingClientRect().height; 
    let { width, height } = document.getElementById('home').getBoundingClientRect();
    let canvas = document.getElementById('homeCanvas');
    canvas.width = width;
    canvas.height = height;
    let c = canvas.getContext('2d');
    c.clearRect(0, 0, width, height); 
    let w = [], h = [];
    for (let i = 0; i <= 100; i++) {
        w.push(width / 100 * i)
    }
    for (let i = 0; i <= 100; i++) {
        h.push(height / 100 * i)
    }
    //convert contentHeight into a percentage value
    contentHeight = Math.ceil(contentHeight / h[1]); 
    let tooTall = false; 
    if (23 + contentHeight >= 98) tooTall = true; 
    c.lineWidth = 12; 
    c.strokeStyle = "#222"
    followPath(); 
    c.stroke()
    c.fillStyle = "#222"
    // c.fillStyle = "#222222cc"
    c.globalAlpha = 0.8
    c.fill()


    function pathFromPoints(points) {
        c.beginPath();
        c.moveTo(w[points[0][0]], h[points[0][1]]);
        for (let i = 1; i < points.length; i++) {
            c.lineTo(w[points[i][0]], h[points[i][1]])
        }
        c.closePath();
    }

    function followPath() {
        let heightAdjust = 0; 
        if (tooTall) {
            heightAdjust = -8; 
            document.getElementById('homeBlurb').style.top = '10%'
        }
        else {
            document.getElementById('homeBlurb').style.top = '18%'
        }
        c.beginPath();
        c.moveTo(w[22], h[heightAdjust + 15]);
        c.lineTo(w[68], h[heightAdjust + 15]); 
        c.lineTo(w[72], h[heightAdjust + 23]); 
        c.lineTo(w[72], h[heightAdjust + 19 + contentHeight -4]); 
        c.lineTo(w[68], h[heightAdjust + 19 + contentHeight + 4]); 
        c.lineTo(w[31], h[heightAdjust + 19 + contentHeight + 4]); 
        c.lineTo(w[27], h[heightAdjust + 19 + contentHeight - 4]); 
        c.lineTo(w[27], h[heightAdjust + 28]); 
        c.closePath();
    }

}