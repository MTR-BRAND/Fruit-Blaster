const gun = document.querySelector("#gun")
const gunSound = new Audio("Sound/gunSound1.mp3")
const eggplant = document.querySelector('.eggplant')
const KillSound = new Audio("Sound/kill.mp3")

const enemy = ['asset/apple.png', 'asset/chicken.png', 'asset/corn.png', 'asset/eggplant.png', 'asset/pumpink.png']

let index = 0

document.addEventListener("keydown" || "click", (event) => {
    
    if (event.key === "f" && index < enemy.length) {
        gunSound.play()
        gunSound.currentTime = 0;
        const bullet = document.createElement('img')
        bullet.src = "asset/bullet.png"
        bullet.className = 'bullet'
        document.body.appendChild(bullet)
        gsap.fromTo(bullet,
            { x: 0 },
            { x: 1100, opacity: 0, duration : 0.5 }
        )
        
        gsap.fromTo(".gun",
            { rotate: "-10deg"  , ease: "elastic.inOut(1,0.1)",},// from
            { rotate: 0 },// to
        )
        
            setTimeout(() => {
                eggplant.src = enemy[index]
                KillSound.play()
            }, 700);
            
            index++
        
            if (index === enemy.length) {
                index = 0;
                
            }
            
        }
    })
