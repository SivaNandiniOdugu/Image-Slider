const slides=document.querySelectorAll(".slides img");
let Slideindex=0;
let intervelid=null;


document.addEventListener("DOMContentLoaded",initializeSlide);
function initializeSlide(){
    if(slides.length > 0)
 slides[Slideindex].classList.add("displaySlide");
 intervelid=setInterval(nextSlide,1000);


}
function showSlide(index){
    if(index>=slides.length){
      Slideindex=0;
    }
      
    else if(index<0){
     Slideindex=slides.length-1;
    }
   slides.forEach(slide => {
       slide.classList.remove("displaySlide");
   });
       
 slides[Slideindex].classList.add("displaySlide");

}
function prevSlide(){
   clearInterval(intervelid);
    Slideindex--;
    showSlide(Slideindex);

}
function nextSlide(){
        Slideindex++;
    showSlide(Slideindex);

}
