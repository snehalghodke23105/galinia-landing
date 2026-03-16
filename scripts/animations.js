gsap.registerPlugin(ScrollTrigger)

/* HERO TEXT */

gsap.from(".hero h1",{

y:100,
opacity:0,
duration:1.2

})

/* PHONE 3D */

gsap.to(".phone",{

scrollTrigger:{

trigger:".hero",
scrub:1

},

rotationY:20,
rotationX:-5

})

/* FEATURES */

gsap.from(".feature",{

scrollTrigger:".features",

y:80,
opacity:0,
stagger:.2

})

/* VIDEO */

gsap.from(".phone-video",{

scrollTrigger:".app-preview",

scale:.8,
opacity:0

})