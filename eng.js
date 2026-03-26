    let cX = 50;
    let cY = 50;
    let cW = 500;
    let cH = 500;
    let dx = -5;

    let bgcolor = "white";
   

    let bx = cX + 1;
    let by = cY + 1;
    let bColor = "black";
    let bH = 40;
    let bW = 40;





    function draw() {
        let main = document.getElementById("mainCanvas");
        let contxt = main.getContext('2d');
        contxt.clearRect(0,0, main.width, main.height);

        contxt.fillStyle = bgcolor;
        contxt.fillRect(cX, cY, cW, cH);
        



    }

    function drawPlayer() {
        let main = document.getElementById("mainCanvas");
        let contxt = main.getContext('2d');

        
        contxt.fillStyle = bColor;
        contxt.fillRect(bx,by,bH,bW);
        
    }

    
    window.addEventListener("keydown", (e) => {
        let main = document.getElementById("mainCanvas");
        if (e.key == "ArrowRight" && bx < main.width - bW) {
            bx -= dx;
            bColor = "black";
        }
        else if(e.key == "ArrowLeft"  && bx >50)
        {
            bx += dx;
         
                bColor = "green";
                    
        }
        else if(e.key == "ArrowDown" && by < main.height - bH){
            by -=dx;
        }
        else if (e.key == "ArrowUp" && by > bH-2){
            by+=dx;
        }

          window.requestAnimationFrame(() => {
                draw();
                drawPlayer();
});
        }
    )
    draw();
    drawPlayer();