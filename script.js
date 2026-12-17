(function(){
  var b=document.getElementById('theme'),r=document.documentElement;
  var dark=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches;
  function set(d){r.setAttribute('data-theme',d?'dark':'light');b.textContent=d?'Light mode':'Dark mode'}
  set(dark);
  b.addEventListener('click',function(){dark=!dark;set(dark)});
})();
