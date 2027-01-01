document.querySelectorAll('.vwrap').forEach(function(w){
  var v=w.querySelector('video'),b=w.querySelector('.play');
  v.controls=false;
  b.addEventListener('click',function(){
    if(!v.dataset.ready){
      v.dataset.ready='1';
      v.style.backgroundImage='none';
      v.controls=true;
      b.style.display='none';
    }
    v.play();
  });
});
