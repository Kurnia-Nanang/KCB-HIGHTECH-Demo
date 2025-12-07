(function(){
      const robot = document.getElementById('robot');

      document.addEventListener('mousemove', e => {
        const rect = robot.getBoundingClientRect();
        const cx = rect.left + rect.width/2; const cy = rect.top + rect.height/2;
        const dx = (e.clientX - cx)/rect.width; const dy = (e.clientY - cy)/rect.height;
        robot.style.transform = `perspective(900px) rotateY(${dx*6}deg) rotateX(${ -dy*4 }deg) translateZ(6px)`;
      });

      const particles = document.getElementById('particles');
      for(let i=0;i<12;i++){const d=document.createElement('div');d.className='p';const s=6+Math.random()*36;d.style.width=s+'px';d.style.height=s+'px';d.style.left=(Math.random()*100)+'%';d.style.top=(Math.random()*100)+'%';d.style.background='radial-gradient(circle at 30% 30%, rgba(0,230,255,0.9), rgba(0,150,255,0.2))';d.style.opacity=(0.04+Math.random()*0.16).toString();particles.appendChild(d)}

      const canvas = document.getElementById('glowCanvas');
      function resize(){canvas.width = robot.clientWidth; canvas.height=robot.clientHeight;}
      resize(); window.addEventListener('resize', resize);
      const ctx = canvas.getContext('2d');
      document.addEventListener('pointermove', e => {
        const r = robot.getBoundingClientRect();
        const x = e.clientX - r.left; const y = e.clientY - r.top;
        drawGlow(x,y);
      });
      function drawGlow(x,y){ctx.clearRect(0,0,canvas.width,canvas.height); const g=ctx.createRadialGradient(x,y,10,x,y,Math.max(canvas.width,canvas.height)/2); g.addColorStop(0,'rgba(0,230,255,0.09)'); g.addColorStop(0.35,'rgba(0,230,255,0.03)'); g.addColorStop(1,'rgba(0,0,0,0)'); ctx.fillStyle=g; ctx.fillRect(0,0,canvas.width,canvas.height);} 

      let t=0; setInterval(()=>{t+=0.012; const s = 1 + Math.sin(t)*0.035; robot.style.filter = `saturate(${1.03 + Math.sin(t)/30})`; },40);
    })();