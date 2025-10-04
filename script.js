let nav = document.getElementById("nav");
let heading = document.getElementById("heading");
let main = document.querySelector("main");


gsap.fromTo(nav,{
 
    y:0,
    opacity:0
},{
    y: "2vh",
     delay:.8,
    opacity:1
})
gsap.to(nav, {
    width: "50vw",                    // Target width when animation completes
    justifyContent: "space-between",  // Change layout to space-between
    x: "20vw",                        // Move nav horizontally (instead of marginX)
    scrollTrigger: {
        trigger: heading,             // Trigger when heading comes into view
        start: "top top",          // Start when heading top hits viewport bottom
                   // End when heading top hits viewport center
        scrub: 1,                     // Smooth animation tied to scroll progress
        toggleActions: "play none none reverse"  // Only animate on scroll, reverse when scrolling back
    }
})

let bgimage = document.querySelector(".animations");
gsap.from(bgimage,{
    opacity: 0,
    y:20, 
    x:-30,  
    duration:.5,
    delay: .2
})

let animations = document.querySelector(".bganimation");
gsap.from(animations,{
    opacity: 0,
    y:20,   
    delay: .8
})

let marquee = document.querySelector(".marquee");
gsap.from(marquee,{
    y:20,
    opacity:0,
    delay:.8
})

let text = document.querySelector(".textanimation");
gsap.from(text,{
    y: 50,
    opacity: 0,
    duration: 2,
    delay: 2
})
let animationsdevelop = document.querySelector(".developanimation");
gsap.from(animationsdevelop,{
    opacity: 0,
    y:20,   
    delay: .8
})
let rightanimation = document.querySelector(".rightanimation");
gsap.from(rightanimation,{
    x: 50,
    opacity: 0,
    duration: 2,
    delay: 2
})

// let nav1 = document.getElementById("nav");

// gsap.from(nav1,{
//     y: -50,
//     opacity: 0,
//     duration: 2,
//     delay: 2
// })

let text1 = document.querySelectorAll(".gsaptext");
text1.forEach(element => {
    let split = new SplitText(element, {type: "lines,words,chars"});
    let lines = split.lines;

    gsap.from(lines, {
        scrollTrigger: {
            trigger: element,
            start: "top 80%",       // Start when heading top hits viewport bottom
        },
        scrub: 1,
        opacity: 0,
        y: 50,
    duration: 0.5,
    stagger: 0.1
});
});


let image = document.querySelectorAll(".image");
image.forEach(img => {
    gsap.fromTo(img, {
        // Starting state - image is hidden, curtain closed at bottom
        y: 0,                       // Keep in normal position
        opacity: 1,                 // Visible (but scaled down)
        scaleY: 0,                  // Vertically compressed (curtain closed)
        transformOrigin: "bottom"   // Scale from bottom (curtain reveals from bottom up)
    }, {
        // End state - image fully revealed
        y: 0,                       // Stay in normal position
        opacity: 1,                 // Fully visible
        scaleY: 1,                  // Full height (curtain fully opened)
        duration: 0.4,              // Animation duration
        ease: "power2.out",         // Smooth easing
        scrollTrigger: {
            trigger: img,           // Fixed: Use individual element, not the NodeList
            start: "bottom 100%",      // Start when image top hits bottom of viewport (enters screen)
            // end: "top 30%",         // End when image top hits 30% of viewport
            // scrub: 1,               // Tied to scroll progress
            // toggleActions: "play none none reverse"
        }
    });
});

let elems = document.querySelectorAll(".elems li");

// Add event listeners to each individual element
elems.forEach(elem => {
    elem.addEventListener("mouseenter", () => {
        gsap.to(elem, {
            backgroundColor: "black",
            color: "white",
            duration: 0.3,
            ease: "power2.out",
            
             transformOrigin: "bottom" 

        });
    });
    
    elem.addEventListener("mouseleave", () => {
        gsap.to(elem, {
            backgroundColor: "transparent", // or original color
            color: "initial", // or original color
            duration: 0.3,
            ease: "power2.out",
            scaleY:1
        });
    });
});

let cursor = document.querySelector(".mouse");

// Initial position (center of screen)
gsap.set(cursor, {
    x: innerWidth/2 - cursor.offsetWidth/2,
    y: innerHeight/2 - cursor.offsetHeight/2
});

// Follow mouse movement
document.addEventListener("mousemove", (e) => {
    gsap.to(cursor, {
        x: e.clientX - cursor.offsetWidth/2,
        y: e.clientY - cursor.offsetHeight/2,
        duration: 0.2,
        ease: "power2.out"
    });
});

