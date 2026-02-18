let score1 = 0
let score2 = 0

function add1L() {
    score1 = score1 + 1
    document.getElementById("score1").innerText=score1
}

function add2L() {
    score1 = score1 + 2
    document.getElementById("score1").innerText=score1
}

function add3L() {
    score1 = score1 + 3
    document.getElementById("score1").innerText=score1
}

function add1R() {
    score2 = score2 + 1
    document.getElementById("score2").innerText=score2
}

function add2R() {
    score2 = score2 + 2
    document.getElementById("score2").innerText=score2
}

function add3R() {
    score2 = score2 + 3
    document.getElementById("score2").innerText=score2
}

function reset() {
    score1=0
    document.getElementById("score1").innerText=score1
    score2=0
    document.getElementById("score2").innerText=score2
}