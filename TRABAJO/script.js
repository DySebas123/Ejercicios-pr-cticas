function ejr01() {
    let nm = parseFloat(document.getElementById("num").value);
    let rsltF;

    if (nm === 0) {
        rsltF = "El número que ingreso es CERO";
    } else if(nm % 2 === 0) {
        rsltF = "El número es PAR";
    } else {
        rsltF = "El número es IMPAR";
    }
    document.getElementById("mostrar1").textContent = rsltF;
}

function ejr02() {
    let mstr = "Del 1 al 10: <br><br>"
    for (let i = 10; i >= 1; i--) {
        if (i === 0) {
            mstr += i + " es CERO.";
        } else if (i % 2 === 0) {
            mstr += i + " es PAR -- ";
        } else {
            mstr += i + " es IMPAR -- ";
        }
    }
    document.getElementById("mostrar2").innerHTML = mstr;
}


function ejr03() {
    let bs = parseFloat(document.getElementById("base").value);
    let al = parseFloat(document.getElementById("altura").value);

    let fin = (bs * al) / 2;

    document.getElementById("mostrar3").textContent = "El resultado del área del triángulo es: " + fin;
}

function ejr04() {
    let array = [];
    for(let i=1; i<=20; i++) {
        array.push[i] + "-";
    }

    document.getElementById("mostrar4").innerHTML = array;
}

function ejr04() {
    let mros = [];
    let rsltds = [];

    for (let i = 1; i <= 20; i++) {
        mros.push(i);
    }

    for (let i = 0; i < mros.length; i++) {
        if (mros[i] === 0) {
            rsltds.push(mros[i] + " es CERO");
        } else if (mros[i] % 2 === 0) {
            rsltds.push(mros[i] + " es PAR");
        } else {
            rsltds.push(mros[i] + " es IMPAR");
        }
    }

    document.getElementById("mostrar4").innerHTML = rsltds.join(" -- ");
}
