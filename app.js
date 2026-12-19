const $=s=>document.querySelector(s),cards=[...document.querySelectorAll('.art')],dialog=$('dialog')
const projects=[
['waste-to-wealth','waste-to-wealth-3xbb','A buyer looking for fruit peels needs to know whether a listing actually contains fruit peels. I built an image check into the submission process.','A Flask endpoint passes the photo to a TensorFlow model that distinguishes fruit peels, vegetable peels and other images. The app compares that result with the category the seller selected and flags mismatches.','The image check helps screen a listing. It cannot verify the weight or condition of the material.'],
['non-union-fracture-healing-prediction','non-union-fracture-healing-predicti',"A machine learning model for predicting failed healing in patients with non-union fractures.", "The linked demo demonstrates one part of the project. It uses ResNet50 to classify X-rays for fracture presence. It cannot predict healing outcomes or provide medical advice.", "Python · Pandas · NumPy · Scikit-learn · TensorFlow · Matplotlib · Seaborn"],
['AI-Digital-Forensics','https://manas-ai-digital-forensics.streamlit.app/',"An AI-powered digital forensics application that analyzes video evidence, classifies criminal activities, detects weapons, extracts key evidence frames, verifies evidence integrity and generates forensic reports.", "The prototype uses CLIP to encode video frames and YOLOv8 to flag possible weapons. It records SHA-256 hashes in a chain-of-custody ledger. Predictions require human review and cannot establish guilt.", "Python · PyTorch · YOLOv8 · CLIP · OpenCV · Streamlit · NumPy · Pandas · Matplotlib"]]
cards.forEach((card,i)=>card.onclick=()=>{
 const [repo,site,...text]=projects[i]
 $('#title').textContent=card.nextElementSibling.textContent
 $('dialog .body').replaceChildren(...text.map(s=>Object.assign(document.createElement('p'),{textContent:s})))
 $('dialog .pill').href=site.startsWith('https://')?site:'https://'+site+'.vercel.app/'
 $('dialog .link').href='https://github.com/manasthatipalli/'+repo
 dialog.showModal()
})
$('.close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog&&!dialog.matches(':hover'))dialog.close()}
const {sin,cos,exp,PI}=Math
function surface(canvas,W,H){
 let w=Math.ceil(canvas.clientWidth*Math.min(devicePixelRatio,2)),h=Math.ceil(canvas.clientHeight*Math.min(devicePixelRatio,2))
 if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
 const c=canvas.getContext('2d');c.clearRect(0,0,w,h)
 let k=Math.min(w/W,h/H)
 c.setTransform(k,0,0,k,w/2,h/2)
 return c
}
function art(canvas,i){
 const c=surface(canvas,600,348)
 if(i===2){
 c.fillStyle='#583367'
 for(let y=-175;y<180;y+=14)for(let x=-310;x<320;x+=14)c.fillRect(x,y,1.8,1.8)
 c.strokeStyle='#ecbeff'
 c.lineWidth=3
 for(const x of [-1,1])for(const y of [-1,1]){
 c.beginPath();c.moveTo(x*112,y*112);c.lineTo(x*160,y*112);c.lineTo(x*160,y*66);c.stroke()
 }
 for(let j=0;j<42;j++){
 const a=j*PI/21
 for(let k=0;k<95;k++){
 const t=k*PI/47.5,r=87+12*cos(3*t)+6*sin(a*2+5*t)
 c.fillStyle=j<21?'#ffcbe9':'#c498ff'
 c.globalAlpha=.25+.65*(1+cos(a+t))/2
 c.beginPath();c.arc(r*cos(t)+14*cos(a),r*sin(t)+14*sin(a),1.5,0,2*PI);c.fill()
 }
 }
 c.globalAlpha=1;c.fillStyle='#ffe6f7'
 c.beginPath();c.moveTo(-21,-35);c.lineTo(38,0);c.lineTo(-21,35);c.closePath();c.fill()
 return
 }
 c.fillStyle=i?'#16375c':'#234537'
 for(let y=-175;y<180;y+=14)for(let x=-310;x<320;x+=14)c.fillRect(x,y,1.8,1.8)
 c.rotate(i?-.59:-.86)
 const colors=i?['#81baff','#cff5ff']:['#97d35c','#dcff9e']
 for(let j=0;j<=90;j++){
 let t=j/90,y=310*(t-.5)
 let r=i?22+31*exp(-((Math.abs(y)-117)**2)/440)+7*cos(t*PI*2):106*Math.pow(sin(PI*t),.65)*(1-.34*cos(PI*t))
 for(let k=0;k<=60;k++){
 let a=k/60*PI,x=r*cos(a),z=r*sin(a),Y=y+.24*z
 if(i){
 Y+=13*cos(PI*x/54)*Math.sign(y)*exp(-((Math.abs(y)-155)**2)/340)
 if(Math.abs(Y-.52*x-8*sin(.16*x))<6)continue
 if(Y>0)x+=5
 }else{
 Y+=.16*x+8*sin(t*6+x/33)
 if(Math.abs(x)<2.2)continue
 }
 c.globalAlpha=.35+.65*(1+cos(a+1.4*t))/2
 c.fillStyle=colors[Number(k<27)]
 c.beginPath();c.arc(x,Y,i?1.24:1.38,0,PI*2);c.fill()
 }
 }
 c.globalAlpha=1
 if(!i){c.strokeStyle='#cefd84';c.lineWidth=2;c.beginPath();c.moveTo(0,-154);c.quadraticCurveTo(53,5,-8,173);c.stroke()}
}
new ResizeObserver(()=>{cards.forEach((el,i)=>art(el.querySelector('canvas'),i))}).observe(document.body)
const viewer=$('.viewer')
$('.viewer .close').onclick=()=>viewer.close()
viewer.onclick=e=>{if(e.target===viewer&&!viewer.matches(':hover'))viewer.close()}
for(const link of document.querySelectorAll('.cert')){
 link.addEventListener('click',e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
  e.preventDefault()
  const title=link.closest('.entry').querySelector('h3').textContent
  $('#cert-title').textContent=title
  $('.viewer .link').href=link.href
  $('.sheets').replaceChildren(...Array.from({length:Number(link.dataset.pages)},(_,i)=>{
   const page=new Image()
   page.alt=title+' — certificate '+(i+1)+' of '+link.dataset.pages
   page.src=link.href.replace(/\.pdf$/,'-'+(i+1)+'.jpg')
   return page
  }))
  viewer.showModal()
  viewer.scrollTop=0
 })
}
