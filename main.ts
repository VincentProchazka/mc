let hrajeSe = false
let level = 1
let nejvyssiLevel = 0
let radek = 4
let poziceX = 0
let sirkaBloku = 3
let smer = 1
let rychlost = 320

let predchoziStart = 0
let predchoziSirka = 3
let patra = [0, 0, 0, 0, 0]

// Doba svitu a pauzy pro každou číslici na konci (v ms)
let svitCislice = 850
let pauzaCislice = 300

basic.showArrow(ArrowNames.West)

input.onButtonPressed(Button.A, function () {
    if (!hrajeSe) {
        spustitHru()
        return
    }
    polozBlok()
})

input.onButtonPressed(Button.B, function () {
    if (!hrajeSe) {
        ukazLevelPomalu(nejvyssiLevel)
        basic.pause(300)
        basic.showArrow(ArrowNames.West)
    }
})

function vykresliCislici(cislo: number) {
    basic.clearScreen()

    if (cislo == 0) {
        led.plot(1, 0); led.plot(2, 0); led.plot(3, 0)
        led.plot(1, 1); led.plot(3, 1)
        led.plot(1, 2); led.plot(3, 2)
        led.plot(1, 3); led.plot(3, 3)
        led.plot(1, 4); led.plot(2, 4); led.plot(3, 4)
    } else if (cislo == 1) {
        led.plot(2, 0)
        led.plot(1, 1); led.plot(2, 1)
        led.plot(2, 2)
        led.plot(2, 3)
        led.plot(1, 4); led.plot(2, 4); led.plot(3, 4)
    } else if (cislo == 2) {
        led.plot(1, 0); led.plot(2, 0); led.plot(3, 0)
        led.plot(3, 1)
        led.plot(1, 2); led.plot(2, 2); led.plot(3, 2)
        led.plot(1, 3)
        led.plot(1, 4); led.plot(2, 4); led.plot(3, 4)
    } else if (cislo == 3) {
        led.plot(1, 0); led.plot(2, 0); led.plot(3, 0)
        led.plot(3, 1)
        led.plot(1, 2); led.plot(2, 2); led.plot(3, 2)
        led.plot(3, 3)
        led.plot(1, 4); led.plot(2, 4); led.plot(3, 4)
    } else if (cislo == 4) {
        led.plot(1, 0); led.plot(3, 0)
        led.plot(1, 1); led.plot(3, 1)
        led.plot(1, 2); led.plot(2, 2); led.plot(3, 2)
        led.plot(3, 3)
        led.plot(3, 4)
    } else if (cislo == 5) {
        led.plot(1, 0); led.plot(2, 0); led.plot(3, 0)
        led.plot(1, 1)
        led.plot(1, 2); led.plot(2, 2); led.plot(3, 2)
        led.plot(3, 3)
        led.plot(1, 4); led.plot(2, 4); led.plot(3, 4)
    } else if (cislo == 6) {
        led.plot(1, 0); led.plot(2, 0); led.plot(3, 0)
        led.plot(1, 1)
        led.plot(1, 2); led.plot(2, 2); led.plot(3, 2)
        led.plot(1, 3); led.plot(3, 3)
        led.plot(1, 4); led.plot(2, 4); led.plot(3, 4)
    } else if (cislo == 7) {
        led.plot(1, 0); led.plot(2, 0); led.plot(3, 0)
        led.plot(3, 1)
        led.plot(2, 2)
        led.plot(2, 3)
        led.plot(2, 4)
    } else if (cislo == 8) {
        led.plot(1, 0); led.plot(2, 0); led.plot(3, 0)
        led.plot(1, 1); led.plot(3, 1)
        led.plot(1, 2); led.plot(2, 2); led.plot(3, 2)
        led.plot(1, 3); led.plot(3, 3)
        led.plot(1, 4); led.plot(2, 4); led.plot(3, 4)
    } else if (cislo == 9) {
        led.plot(1, 0); led.plot(2, 0); led.plot(3, 0)
        led.plot(1, 1); led.plot(3, 1)
        led.plot(1, 2); led.plot(2, 2); led.plot(3, 2)
        led.plot(3, 3)
        led.plot(1, 4); led.plot(2, 4); led.plot(3, 4)
    }
}

function ukazLevelPomalu(hodnota: number) {
    let text = "" + hodnota
    for (let i = 0; i < text.length; i++) {
        let c = parseInt(text.charAt(i))
        vykresliCislici(c)
        basic.pause(svitCislice)
        basic.clearScreen()
        basic.pause(pauzaCislice)
    }
}

function spustitHru() {
    patra = [0, 0, 0, 0, 0]
    level = 1
    radek = 4
    sirkaBloku = 3
    poziceX = 0
    smer = 1
    rychlost = 320
    hrajeSe = true
    vykresli()
}

function konecHry() {
    hrajeSe = false
    if (level > nejvyssiLevel) {
        nejvyssiLevel = level
    }
    music.playTone(131, 300)
    basic.showIcon(IconNames.No)
    basic.pause(500)

    ukazLevelPomalu(level)
    basic.pause(300)
    basic.showArrow(ArrowNames.West)
}

function polozBlok() {
    let novyStart = poziceX
    let novaSirka = sirkaBloku

    if (radek < 4) {
        let novyKonec = poziceX + sirkaBloku
        let predchoziKonec = predchoziStart + predchoziSirka

        if (poziceX > predchoziStart) {
            novyStart = poziceX
        } else {
            novyStart = predchoziStart
        }

        let konec = novyKonec
        if (predchoziKonec < konec) {
            konec = predchoziKonec
        }

        novaSirka = konec - novyStart

        if (novaSirka <= 0) {
            konecHry()
            return
        }
    }

    let maska = 0
    for (let x = novyStart; x < novyStart + novaSirka; x++) {
        maska = maska + (1 << x)
    }
    patra[radek] = maska

    predchoziStart = novyStart
    predchoziSirka = novaSirka
    sirkaBloku = novaSirka

    // Jemné zrychlení po každém patře
    if (rychlost > 110) {
        rychlost -= 15
    }
    music.playTone(440 + (4 - radek) * 90, 40)

    radek -= 1
    if (radek < 0) {
        // Dokončeno všech 5 pater = postup do dalšího levelu
        level += 1
        patra = [0, 0, 0, 0, 0]
        radek = 4
        sirkaBloku = 3
        predchoziStart = 0
        predchoziSirka = 3
        if (rychlost > 90) {
            rychlost -= 40
        }
        music.playTone(988, 120)
    }

    poziceX = 0
    smer = 1
    vykresli()
}

function vykresli() {
    basic.clearScreen()

    for (let y = 0; y < 5; y++) {
        let maska = patra[y]
        for (let x = 0; x < 5; x++) {
            if ((maska & (1 << x)) != 0) {
                led.plotBrightness(x, y, 110)
            }
        }
    }

    for (let i = 0; i < sirkaBloku; i++) {
        let x = poziceX + i
        if (x >= 0 && x <= 4) {
            led.plotBrightness(x, radek, 255)
        }
    }
}

basic.forever(function () {
    if (!hrajeSe) {
        basic.pause(100)
        return
    }

    vykresli()
    basic.pause(rychlost)

    poziceX += smer
    if (poziceX + sirkaBloku > 5) {
        poziceX = 5 - sirkaBloku
        smer = -1
    } else if (poziceX < 0) {
        poziceX = 0
        smer = 1
    }
})