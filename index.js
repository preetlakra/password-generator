const symbols = ["~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

const numbers = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"]

const alphabets = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"]


let passwordOneEl = document.getElementById("password-one")
let passwordTwoEl = document.getElementById("password-two")


function getRandomNumber() {
    let result = []
    for (let i=0; i<3; i++){
        let randomNumber = Math.floor(Math.random() * numbers.length)
        result.push(numbers[randomNumber])
    }
    return result
}
function getRandomAlphabet() {
    let result = []
    for (let i=0; i<3; i++){
        let randomAlphabet = Math.floor(Math.random() * alphabets.length)
        result.push(alphabets[randomAlphabet])
    }
    return result
}
function getRandomSymbol() {
    let result = []
    for (let i=0; i<3; i++){
        let randomSymbols = Math.floor(Math.random() * numbers.length)
        result.push(symbols[randomSymbols])
    }
    return result
}

function generatingPasswords() {
    let passwordOne = [
        ...getRandomAlphabet(),
        ...getRandomNumber(),
        ...getRandomSymbol()
    ]

    let passwordTwo = [
        ...getRandomAlphabet(),
        ...getRandomNumber(),
        ...getRandomSymbol()
    ]

    passwordOneEl.textContent = passwordOne.join("")
    passwordTwoEl.textContent = passwordTwo.join("")
}

async function copyPassword(event) {
    let button = event.currentTarget

    await navigator.clipboard.writeText(button.textContent)

    button.dataset.copy = "Copied!"

    setTimeout(function() {
        button.dataset.copy = "Click to copy"
    }, 2000)
}


passwordOneEl.addEventListener("click", copyPassword)
passwordTwoEl.addEventListener("click", copyPassword)