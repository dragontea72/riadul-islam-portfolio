(function(){
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav a'));
  var sections = links.map(function(a){ return document.querySelector(a.getAttribute('href')); }).filter(Boolean);
  var topBtn = document.getElementById('top');

  function spy(){
    var pos = window.scrollY + window.innerHeight * 0.3;
    var current = null;
    sections.forEach(function(s){ if (s.offsetTop <= pos) current = s; });
    links.forEach(function(a){
      a.classList.toggle('is-active', !!current && a.getAttribute('href') === '#' + current.id);
    });
    topBtn.classList.toggle('show', window.scrollY > 500);
  }

  var ticking = false;
  window.addEventListener('scroll', function(){
    if (!ticking){ window.requestAnimationFrame(function(){ spy(); ticking = false; }); ticking = true; }
  }, {passive:true});
  window.addEventListener('resize', spy);
  spy();

  var toggle = document.getElementById('navtoggle');
  var nav = document.getElementById('nav');
  toggle.addEventListener('click', function(){
    var open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
  nav.addEventListener('click', function(e){
    if (e.target.closest('a') && nav.classList.contains('open')){
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', false);
    }
  });

  topBtn.addEventListener('click', function(){
    window.scrollTo({top:0, behavior: reduce ? 'auto' : 'smooth'});
  });

  document.getElementById('yr').textContent = new Date().getFullYear();
})();
