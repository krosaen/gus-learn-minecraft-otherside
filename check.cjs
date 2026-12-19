const assert=require('node:assert/strict')
const elements={}
function el(){return {style:{},classList:{add(){},remove(){}},append(){},replaceChildren(){},pause(){},play(){return Promise.resolve()},getContext(){return {fillRect(){}}}}}
const document={createElement:el,getElementById:id=>elements[id]??=el(),querySelector:el,querySelectorAll:()=>[el(),el(),el()]}
const window={AudioContext:class{resume(){} createOscillator(){return {frequency:{},connect:g=>g,start(){},stop(){}}}createGain(){return {disconnect(){},connect(){},gain:{setValueAtTime(){},linearRampToValueAtTime(){},exponentialRampToValueAtTime(){}}}}}}
function requestAnimationFrame(){}
eval(require('fs').readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]+`
$('speed').value='.75';$('section').value='0'
assert.equal(white[11].m,60)
assert.equal(events.length,32)
$('step').onclick();assert.equal(pos,1)
$('step').onclick();assert.equal(pos,1.5)
lesson(1);assert.deepEqual(events.filter(e=>e.left).map(e=>white[e.i].m),[48,45,41,43])
lesson(2);assert.equal(events.length,56)
$('loop').ariaPressed='true';$('guide').ariaPressed='true'
play();tick(last+200);assert(pos>0)
audio.duration=195;audio.onloadedmetadata();play()
audio.currentTime=start()+16*beat+.01;tick(last+20);assert.equal(pos,0)
$('loop').onclick();audio.currentTime=start()+16*beat+.01;tick(last+20);assert(!playing)
console.log('Practice checks passed')
`)
