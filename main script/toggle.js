    function toggleMenu(){
      const menu = document.getElementById("menu");
      const toggleBtn = document.getElementById("toggleBtn");
      menu.classList.toggle("show");
      document.body.classList.toggle("menu-open");

      // Toggle icon between hamburger and X
      const icon = toggleBtn.querySelector('i');
      if(menu.classList.contains('show')){
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
      } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
      }
    }

    function toggleDropdown(e){
      e.preventDefault(); // prevent page refresh
      e.currentTarget.parentElement.classList.toggle("show");
    }function toggleDropdown(e){
  e.preventDefault();
  const parent = e.currentTarget.parentElement;

  // pehle sab dropdown band karo (optional)
  document.querySelectorAll(".dropdown").forEach(drop=>{
    if(drop !== parent) drop.classList.remove("show");
  });

  // ab sirf isko toggle karo
  parent.classList.toggle("show");
}