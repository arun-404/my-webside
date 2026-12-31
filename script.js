const byId = id => document.getElementById(id);
function luminance(hex) {
  return hex.slice(1).match(/../g).reduce((sum, pair, i) => {
    const c = parseInt(pair,16)/255;
    const linear = c <= .04045 ? c/12.92 : ((c+.055)/1.055)**2.4;
    return sum + linear * [.2126,.7152,.0722][i];
  },0);
}
function refresh() {
  const colors = ['ink','paper'].map(id => byId(id).value);
  const [a,b] = colors.map(luminance).sort((x,y)=>x-y);
  const ratio = (b+.05)/(a+.05);
  Object.assign(byId('sample').style,{color:colors[0],background:colors[1]});
  byId('score').textContent = ratio.toFixed(2)+' to 1 · '+(ratio>=4.5?'Passes':'Fails')+' AA for normal text';
}
if (byId('sample')) {
  document.querySelectorAll('input').forEach(input => input.oninput = refresh);
  refresh();
  let remaining = 1500, deadline, interval;
  const toggle = byId('toggle');
  function draw() {
    const time = [Math.floor(remaining/60),remaining%60].map(n=>String(n).padStart(2,'0')).join(':');
    byId('clock').textContent = time;
    document.title = (remaining ? time : 'Time’s up')+' · Arun Singh';
  }
  function stop() {
    clearInterval(interval);
    interval = null;
    toggle.textContent = remaining === 1500 ? 'Start' : remaining ? 'Resume' : 'Start again';
  }
  function tick() {
    remaining = Math.max(0,Math.ceil((deadline-Date.now())/1000));
    draw();
    if (!remaining) stop();
  }
  toggle.onclick = () => {
    if (interval) { tick(); stop(); return; }
    remaining ||= 1500;
    deadline = Date.now()+remaining*1000;
    toggle.textContent = 'Pause';
    draw();
    interval = setInterval(tick,250);
  };
  byId('reset').onclick = () => { remaining=1500; stop(); draw(); };
}
