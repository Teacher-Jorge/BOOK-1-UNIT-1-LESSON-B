const input1 = document.getElementById('input1')
const input2 = document.getElementById('input2')
const input3 = document.getElementById('input3')
const input4 = document.getElementById('input4')
const input5 = document.getElementById('input5')
const input6 = document.getElementById('input6')
const input7 = document.getElementById('input7')
const input8 = document.getElementById('input8')
const input9 = document.getElementById('input9')
const input10 = document.getElementById('input10')
const input11 = document.getElementById('input11')
const input12 = document.getElementById('input12')
const input13 = document.getElementById('input13')

const word1 = document.getElementById('word1-Am-I')
const word2 = document.getElementById('word2-Are-you')
const word3 = document.getElementById('word3-Are-we')
const word4 = document.getElementById('word4-I-am')
const word5 = document.getElementById('word5-you-are')
const word6 = document.getElementById('word6-we-re')
const word7 = document.getElementById('word7-I-m')
const word8 = document.getElementById('word8-You-re')
const word9 = document.getElementById('word9-we-are')
const word10 = document.getElementById('word10-You-are')
const word11 = document.getElementById('word11-Are-you')
const word12 = document.getElementById('word12-I-am')
const word13 = document.getElementById('word13-I-m')





input1.addEventListener('keyup', (e) => {
    if (input1.value === "I am" || input1.value === "I'm") {
        audio = document.getElementById('correct')
        audio.play()
        word4.style.color = 'red'
        input1.style.backgroundColor = 'greenyellow'
        input2.focus()
    } else {
        input1.style.backgroundColor = 'yellow'
    }
})

input2.addEventListener('keyup', (e) => {
    if (input2.value === "Are you") {
        audio = document.getElementById('correct')
        audio.play()
        word2.style.color = 'red'
        input2.style.backgroundColor = 'greenyellow'
        input3.focus()
    } else {
        input2.style.backgroundColor = 'yellow'
    }
})

input3.addEventListener('keyup', (e) => {
    if (input3.value === "I'm" || input3.value === "I am" ) {
        audio = document.getElementById('correct')
        audio.play()
        word7.style.color = 'red'
        input3.style.backgroundColor = 'greenyellow'
        input4.focus()
    } else {
        input3.style.backgroundColor = 'yellow'
    }
})

input4.addEventListener('keyup', (e) => {
    if (input4.value === "You're"|| input4.value === "You are") {
        audio = document.getElementById('correct')
        audio.play()
        word8.style.color = 'red'
        input4.style.backgroundColor = 'greenyellow'
        input5.focus()
    } else {
        input4.style.backgroundColor = 'yellow'
    }
})

input5.addEventListener('keyup', (e) => {
    if (input5.value === "Am I") {
        audio = document.getElementById('correct')
        audio.play()
        word1.style.color = 'red'
        input5.style.backgroundColor = 'greenyellow'
        input6.focus()
    } else {
        input5.style.backgroundColor = 'yellow'
    }
})

input6.addEventListener('keyup', (e) => {
    if (input6.value === "you are") {
        audio = document.getElementById('correct')
        audio.play()
        word5.style.color = 'red'
        input6.style.backgroundColor = 'greenyellow'
        input7.focus()
    } else {
        input6.style.backgroundColor = 'yellow'
    }
})

input7.addEventListener('keyup', (e) => {
    if (input7.value === "You are" || input7.value === "You're") {
        audio = document.getElementById('correct')
        audio.play()
        word10.style.color = 'red'
        input7.style.backgroundColor = 'greenyellow'
        input8.focus()
    } else {
        input7.style.backgroundColor = 'yellow'
    }
})

input8.addEventListener('keyup', (e) => {
    if (input8.value === "Are you") {
        audio = document.getElementById('correct')
        audio.play()
        word11.style.color = 'red'
        input8.style.backgroundColor = 'greenyellow'
        input9.focus()
    } else {
        input8.style.backgroundColor = 'yellow'
    }
})

input9.addEventListener('keyup', (e) => {
    if (input9.value === "I am") {
        audio = document.getElementById('correct')
        audio.play()
        word12.style.color = 'red'
        input9.style.backgroundColor = 'greenyellow'
        input10.focus()
    } else {
        input9.style.backgroundColor = 'yellow'
    }
})

input10.addEventListener('keyup', (e) => {
    if (input10.value === "I'm" || input10.value === "I am") {
        audio = document.getElementById('correct')
        audio.play()
        word13.style.color = 'red'
        input10.style.backgroundColor = 'greenyellow'
        input11.focus()
    } else {
        input10.style.backgroundColor = 'yellow'
    }
})

input11.addEventListener('keyup', (e) => {
    if (input11.value === "Are we") {
        audio = document.getElementById('correct')
        audio.play()
        word3.style.color = 'red'
        input11.style.backgroundColor = 'greenyellow'
        input12.focus()
    } else {
        input11.style.backgroundColor = 'yellow'
    }
})

input12.addEventListener('keyup', (e) => {
    if (input12.value === "we're" || input12.value === "we are" ) {
        audio = document.getElementById('correct')
        audio.play()
        word6.style.color = 'red'
        input12.style.backgroundColor = 'greenyellow'
        input13.focus()
    } else {
        input12.style.backgroundColor = 'yellow'
    }
})

input13.addEventListener('keyup', (e) => {
    if (input13.value === "we are") {
        audio = document.getElementById('correct')
        audio.play()
        word9.style.color = 'red'
        input13.style.backgroundColor = 'greenyellow'
    } else {
        input13.style.backgroundColor = 'yellow'
    }
})
