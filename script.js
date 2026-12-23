(() => {
 const intro=document.getElementById('intro');
 const video=document.getElementById('introVideo');
 const skip=document.getElementById('skipIntro');
 const close=()=>{if(!intro||intro.classList.contains('is-leaving'))return;intro.classList.add('is-leaving');if(video)video.pause();window.setTimeout(()=>intro.remove(),900);};
 if(skip)skip.addEventListener('click',close);
 if(video){video.addEventListener('ended',close);video.addEventListener('error',close);const p=video.play();if(p&&p.catch)p.catch(()=>{});}
 if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)close();
})();
