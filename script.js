const pianokeys = document.querySelectorAll('.piano-keys .key')
volumeSlider = document.querySelector('#volume-slider input')

let audio = new Audio('tunes/a.wav');

const playTune = (key)=>{
    audio.src = `tunes/${key}.wav`
    audio.play();

    const clickedKey= document.querySelector(`[data-keys = "${key}"]`)
    clickedKey.classList.add('active')
    setTimeout(()=>{
    clickedKey.classList.remove('active')

    },100)
}


pianokeys.forEach(key=>{

    key.addEventListener('click',()=>playTune(key.dataset.keys))
    
})
const handleVolume = (e)=>{
    audio.volume = e.target.value;
}

const pressedKey=(e)=>{
    playTune(e.key)
}
document.addEventListener('keydown',pressedKey)
volumeSlider.addEventListener('input',handleVolume)
