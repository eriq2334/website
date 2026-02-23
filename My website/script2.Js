// Dark Mode

const toggle = document.getElementById("darkToggle");

toggle.onclick = () => {
document.body.classList.toggle("dark");
};



// Skill Animation on Scroll

const skills = document.querySelectorAll(".bar span");

function showSkills(){

skills.forEach(skill=>{

const rect = skill.getBoundingClientRect();

if(rect.top < window.innerHeight){

skill.style.width = skill.dataset.width;

}

});

}

window.addEventListener("scroll", showSkills);



// Portfolio highlight animation

const items = document.querySelectorAll(".item");

items.forEach((item,i)=>{

item.style.animationDelay = `${i*0.2}s`;

});