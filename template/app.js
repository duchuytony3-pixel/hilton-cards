const $=s=>document.querySelector(s)
const vi=[$('h1').textContent,$('p').textContent]
const config=JSON.parse($('#data').textContent),en=config.en
function change(english){
 const [title,note]=english?en:vi
 document.documentElement.lang=english?'en':'vi'
 $('h1').textContent=title
 $('p').textContent=note
 $('button').textContent=english?'VI':'EN'
 $('button').ariaLabel=english?'Chuyển sang tiếng Việt':'Switch to English'

}
$('button').onclick=()=>{rain();try{localStorage.setItem('chateau.locale.'+config.code,document.documentElement.lang)}catch{}}
let initial=config.language;try{initial=localStorage.getItem('chateau.locale.'+config.code)||initial}catch{};change(initial==='en')
let seed=174
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
for(let i=0;i<330;i++){
 const dot=document.createElement('i'),side=i%2,size=.16+rand()**3*.96,x=rand()*61
 dot.style.cssText=(side?'left':'right')+':'+x+'%;'+(side?'top':'bottom')+':'+rand()*(31-x*.43)+'%;width:'+size+'cqw;height:'+size*(.45+rand())+'cqw;opacity:'+(rand()*.65+.18)+';transform:rotate('+rand()*180+'deg)'
 $('.foil').append(dot)
}

function rain(){
 const card=$('main'),button=$('button'),english=document.documentElement.lang==='vi'
 if(!config.rain||matchMedia('(prefers-reduced-motion: reduce)').matches||!Element.prototype.animate||!CSS.supports('mask-composite','intersect'))return change(english)
 const old=card.cloneNode(true)
 old.lang=document.documentElement.lang
 change(english)
 button.disabled=true
 const gray=document.createElement('div'),water=document.createElement('div')
 gray.className='frozen';water.className='water'
 gray.ariaHidden=water.ariaHidden='true'
 gray.append(old);card.append(gray,water)
 const points=[[.53,.46,0],[.2,.25,130],[.79,.71,235],[.28,.83,310],[.89,.13,420]]
 const height=card.offsetHeight,span=Math.hypot(card.offsetWidth,height)
 for(const [x,y,delay] of points){
   const drop=document.createElement('i'),ring=document.createElement('b')
   drop.style.left='calc('+x*100+'% - 6px)'
   ring.style.left=x*100+'%';ring.style.top=y*100+'%'
   water.append(drop,ring)
   drop.animate([{transform:'translateY(-30px) rotate(-45deg)'},{transform:'translateY('+(height*y-10)+'px) rotate(-45deg)'}],{duration:445,delay,easing:'cubic-bezier(.38,0,.76,.46)'})
   ring.animate([{transform:'scale(.1)',opacity:1},{transform:'scale(3.7)',opacity:0}],{duration:650,delay:delay+445,easing:'ease-out'})
 }
 const start=performance.now()
 function clean(){gray.remove();water.remove();button.disabled=false}
 function frame(now){
   if(!gray.isConnected)return
   const elapsed=now-start
   if(elapsed>1650)return clean()
   if(elapsed>445){
     gray.style.maskImage=points.map(([x,y,delay])=>{
       if(elapsed<=445+delay)return "linear-gradient(black,black)"
       const r=Math.pow(Math.max(0,(elapsed-445-delay)/1150),1.22)*span*.72
       return 'radial-gradient(circle at '+x*100+'% '+y*100+'%, transparent '+Math.max(0,r-3)+'px, black '+(r+1)+'px)'
     }).join(',')
     gray.style.maskComposite='intersect'
   }
   requestAnimationFrame(frame)
 }
 requestAnimationFrame(frame);setTimeout(clean,1900)
}


