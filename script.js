console.log("radhe radhe ");
const users = [
    {name: "Arjun Mehta", pic: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e", bio: "Loves coding, coffee, travel, and late nights."},

{name: "Riya Kapoor", pic: "https://images.unsplash.com/photo-1544006659-f0b21884ce1d", bio: "Design thinker exploring minimal interfaces and simplicity."},

{name: "Kabir Malhotra", pic: "https://images.unsplash.com/photo-1494790108377-be9c29b29330", bio: "Adventure seeker who enjoys mountains and peaceful solitude."},

{name: "Sara Fernandes", pic: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde", bio: "Creates digital art inspired by everyday human emotions."},

{name: "Virat Soni", pic: "https://images.unsplash.com/photo-1527980965255-d3b416303d12", bio: "A calm dreamer building meaningful experiences through technology."},

{name: "Maya Deshmukh", pic: "https://images.unsplash.com/photo-1517841905240-472988babdf9", bio: "Passionate dancer learning new cultural styles daily."},

    {name: "Dev Sharma", pic: "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126", bio: "Tech enthusiast exploring AI and future innovation."},

    {name: "Aisha Qureshi", pic: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39", bio: "Portrait photographer capturing emotions in natural light."},

    {name: "Rohan Verma", pic: "https://images.unsplash.com/photo-1548142813-c348350df52b", bio: "Loves fitness, gaming, travel, and creative work."},

    {name: "Nisha Singh", pic: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e", bio: "Storyteller inspired by people, culture, and compassion."},

    {name: "Krish Patel", pic: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d", bio: "Traveler capturing moments through lenses and memories."},

    {name: "Diya Menon", pic: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e", bio: "Nature lover who documents plants and beautiful landscapes."},

    {name: "Honey Singh", pic: "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126", bio: "A professional singer having good hipe in India"},

    {name: "Ananya Rao", pic: "https://images.unsplash.com/photo-1534528741775-53994a69daeb", bio: "Believes creativity grows when imagination meets discipline."},

    {name: "Yash Garg", pic: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1", bio: "Loves science, books, space, and midnight curiosity."},

    {name: "Jiya Arora", pic: "https://images.unsplash.com/photo-1544005313-94ddf0286df2", bio: "Creates meaningful art inspired by everyday life."},

    {name: "Arnav Tandon", pic: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d", bio: "Fitness lover balancing discipline, passion, and wellness."},

    {name: "Meera Chawla", pic: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e", bio: "Lives for books, conversations, chai, and creativity."},

    {name: "Samar Bhatia", pic: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91", bio: "Coding enthusiast inspired by meaningful human problems."},

    {name: "Tara Joseph", pic: "https://images.unsplash.com/photo-1534528741775-53994a69daeb", bio: "Music addict creating calm vibes every evening."}

];











const cardsContainer = document.querySelector(".cards");
const inp = document.querySelector(".search");

if (!cardsContainer) {
  throw new Error('No element with class "cards" found in the document.');
}
if (!inp) {
  throw new Error('No element with class "search" found in the document.');
}

function forusers(arr) {
  
  cardsContainer.innerHTML = "";

  const frag = document.createDocumentFragment();

  arr.forEach(function(user) {
    
    const card = document.createElement("div");
    card.classList.add("card");

    
    const img = document.createElement("img");
    img.classList.add("bg-img");
    img.src = user.pic;
    img.alt = user.name;

    
    const blured = document.createElement("div");
    blured.classList.add("blured");

    
    const content = document.createElement("div");
    content.classList.add("content");

    
    const h3 = document.createElement("h3");
    h3.textContent = user.name;

    
    const p = document.createElement("p");
    p.textContent = user.bio;

    
    content.appendChild(h3);
    content.appendChild(p);

    
    card.appendChild(img);
    card.appendChild(blured);
    card.appendChild(content);

    frag.appendChild(card);
  });

  cardsContainer.appendChild(frag);
}


forusers(users);


inp.addEventListener("input", function() {
  const query = inp.value.trim().toLowerCase();

  if (query === "") {
    forusers(users);
    return;
  }

  const newUser = users.filter(user => {
    return user.name.toLowerCase().includes(query);
  });

  forusers(newUser);
});

// function forusers(arr) {
//    arr.forEach( function(user){
//        // Parent container where the card will be added
// const flex2 = document.querySelector(".flex2");

// // Create card
// const card = document.createElement("div");
// card.classList.add("card"); 

// // Create image
// const img = document.createElement("img");
// img.classList.add("bg-img"); 
// img.src = user.pic;
// img.alt = "";

// // Create blurred div
// const blured = document.createElement("div");
// blured.style.backgroundImage = `url(${user.pic})` ;
// blured.classList.add("blured"); 

// // Create content container
// const content = document.createElement("div");
// content.classList.add("content"); 

// // Heading
// const h3 = document.createElement("h3");
// h3.textContent = user.name;

// // Paragraph
// const p = document.createElement("p");
// p.textContent = user.bio;

// // Put content elements inside content div
// content.appendChild(h3);
// content.appendChild(p);

// // Append everything inside card
// card.appendChild(img);
// card.appendChild(blured);
// card.appendChild(content);

// // Append card to .flex2
// document.querySelector(".cards").appendChild(card);
//    })
// }
// forusers(users);

// let inp = document.querySelector(".search");
// inp.addEventListener("input", function(){
//     let newUser = users.filter((user)=> {
//         return user.name.toLowerCase.startsWith(inp.value);
//     });
//     document.querySelector(".cards").innerHTML= "";
//     forusers(newUser);
// })


















// let count = 0 ;
// let progress = document.querySelector(".progress-bar");
// let percent = document.querySelector("#percentage");

// let interval = setInterval(function(){
//     if(count < 100){
//         count++ ;
//         progress.style.width = `${count}%`;
//         percent.textContent = `${count}%`;
//     }else{
//         document.querySelector("h3").textContent= "Downloaded.";
//         clearInterval(interval);
//     }
// }, 50)















// let form = document.querySelector("form");
// let inputs = document.querySelectorAll("input");
// let main = document.querySelector("#main");
// form.addEventListener("submit", function(dets){
//     dets.preventDefault();

//     let card = document.createElement("div");
//     card.classList.add("card");

//     let profile = document.createElement("div");
//     profile.classList.add("profile");

//     let img = document.createElement("img");
//     img.setAttribute("src",inputs[0].value);
    
//     let h3 = document.createElement("h3");
//     h3.textContent = inputs[1].value;
//     let h5 = document.createElement("h5");
//     h5.textContent = inputs[2].value;
//     let p = document.createElement("p");
//     p.textContent = inputs[3].value;

//     profile.appendChild(img);
//     card.appendChild(profile);

//     card.appendChild(h3);
//     card.appendChild(h5);
//     card.appendChild(p);
    
//     main.appendChild(card);

//     inputs.forEach(function(val){
//         if(val.type !== "submit"){
//            val.value= "";
//         }   
//     })
    

//     // console.log(inputs[0].value,
//     //             inputs[1].value,
//     //             inputs[2].value,
//     //             inputs[3].value
//     // );
// })
// let main = document.querySelector("#lapi");

// main.addEventListener("mouseover", function(){
//     main.style.backgroundColor = "yellow" ;
// })

// main.addEventListener("mouseout", function(){
//     main.style.backgroundColor = "red";
// })

// window.addEventListener("mousemove",function(dets){
//      main.style.top = dets.clientY  + "px";
//      main.style.left = dets.clientX + "px";   
// })
// let nm = document.querySelector("name");
// nm.addEventListener("input", function(dets){
     
// })
// 
// let form = document.querySelector("#loginForm");
// let email = document.querySelector("#email");
// let pass = document.querySelector("#password");

// form.addEventListener("submit" , function (dets) {
//     dets.preventDefault();

//     document.querySelector("#email-error").textContent = "";
//     document.querySelector("#password-error").textContent = "";

    

//     const checkemail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/ ;
//     const checkpass = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+={}[\]|:;'<>,.?/~`]).{8,}$/;

//     let anemail = checkemail.test(email.value);
//     let anpass = checkpass.test(pass.value);
//     if(!anemail){
//         document.querySelector("#email-error").textContent = "email is not valid" ;
//         document.querySelector(".error-message").style.display = "initial";
        
//     }
//     if(!anpass){
//         document.querySelector("#password-error").textContent = "password is not valid" ;
//         document.querySelector(".password-message").style.display = "initial";
        
//     }
//     if (anemail && anpass) {
//         alert("Login Successful!");
        
//     }

    


// })
