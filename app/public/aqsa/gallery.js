const photoCards=[...document.querySelectorAll('.photo-card')];
const captions=photoCards.map(card=>card.querySelector('span').textContent);
const lightbox=document.getElementById('lightbox');
const lightboxImage=document.getElementById('lightboxImage');
const lightboxCaption=document.getElementById('lightboxCaption');
let activePhoto=0;
function openPhoto(index){
  activePhoto=(index+photoCards.length)%photoCards.length;
  const img=photoCards[activePhoto].querySelector('img');
  lightboxImage.src=img.src;
  lightboxImage.alt=img.alt;
  lightboxCaption.textContent=captions[activePhoto];
  lightbox.classList.add('show');
  lightbox.setAttribute('aria-hidden','false');
}
function closePhoto(){
  lightbox.classList.remove('show');
  lightbox.setAttribute('aria-hidden','true');
}
photoCards.forEach((card,index)=>card.addEventListener('click',()=>openPhoto(index)));
document.getElementById('closeLightbox').addEventListener('click',closePhoto);
document.getElementById('prevPhoto').addEventListener('click',()=>openPhoto(activePhoto-1));
document.getElementById('nextPhoto').addEventListener('click',()=>openPhoto(activePhoto+1));
lightbox.addEventListener('click',event=>{if(event.target===lightbox)closePhoto()});
window.addEventListener('keydown',event=>{
  if(!lightbox.classList.contains('show'))return;
  if(event.key==='Escape')closePhoto();
  if(event.key==='ArrowLeft')openPhoto(activePhoto-1);
  if(event.key==='ArrowRight')openPhoto(activePhoto+1);
});
document.getElementById('toCake').addEventListener('click',()=>location.href='cake.html');
