let slides = document.querySelectorAll('.slide');
let dots = document.querySelectorAll('.dot');
let current = 0;

function showSlide(index){
  const slideWidth = slides[0].offsetWidth;
  document.querySelector('.slides').style.transform = `translateX(-${slideWidth * index}px)`;
  dots.forEach((d,i)=>d.classList.remove('active'));
  dots[index].classList.add('active');
}

function nextSlide(){
  current = (current + 1) % slides.length;
  showSlide(current);
}

setInterval(nextSlide, 6000);

dots.forEach((dot,i)=>{
  dot.addEventListener('click', ()=>{
    current = i;
    showSlide(current);
  });
});