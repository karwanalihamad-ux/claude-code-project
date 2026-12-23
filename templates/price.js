  price(p,b,k){const img=photoFor(p),g=p.g,ph=640,txt=(p.head+' '+bodyT(p)),gold=/زێڕ|زیو|عەیار/.test(txt);ctx.fillStyle=b.deep;ctx.fillRect(0,0,W,H);
    if(img){cover(img,0,0,W,ph,g);ctx.globalAlpha=.18;ctx.fillStyle=b.main;ctx.fillRect(0,0,W,ph);ctx.globalAlpha=1}
    else{const sk=ctx.createLinearGradient(0,0,0,ph);sk.addColorStop(0,b.main);sk.addColorStop(1,b.deep);ctx.fillStyle=sk;ctx.fillRect(0,0,W,ph);hit('bg',0,0,W,ph);
      if(gold){const bar=(x,y,w,h)=>{const gr=ctx.createLinearGradient(x,y,x,y+h);gr.addColorStop(0,'#fbe7a1');gr.addColorStop(.5,'#e0b443');gr.addColorStop(1,'#a8741a');ctx.fillStyle=gr;ctx.beginPath();ctx.moveTo(x+h*.45,y);ctx.lineTo(x+w-h*.45,y);ctx.lineTo(x+w,y+h);ctx.lineTo(x,y+h);ctx.closePath();ctx.fill();ctx.strokeStyle='rgba(90,55,5,.55)';ctx.lineWidth=3;ctx.stroke();ctx.fillStyle='rgba(255,255,255,.35)';ctx.fillRect(x+h*.5,y+8,w-h,6)};
        const bw=230,bh=84,cx=W/2-60,by=ph-250;[[-1.5,0],[-.5,0],[.5,0],[-1,1],[0,1],[-.5,2]].forEach(([i,r])=>bar(cx+i*bw,by-r*(bh-6),bw-14,bh))}
      else{for(let i=0;i<7;i++){ctx.save();ctx.translate(140+i*150,170+(i%3)*110);ctx.rotate((i%2?-1:1)*(.12+i*.03));ctx.fillStyle='#8fb89a';rr(-170,-80,340,160,10);ctx.fill();ctx.strokeStyle='rgba(30,70,40,.6)';ctx.lineWidth=4;rr(-155,-65,310,130,8);ctx.stroke();ctx.fillStyle='rgba(30,70,40,.75)';ctx.font=`800 54px ${F1}`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.direction='ltr';ctx.fillText('100',0,4);ctx.restore()}}
      if(PHTXT){setT(`600 34px ${F2}`,'#fff','center');const hw=ctx.measureText('بۆ دانانی وێنە لێرە دابگرە').width+50;ctx.fillStyle='rgba(0,0,0,.5)';rr(W/2-hw/2,ph-90,hw,64,32);ctx.fill();ctx.fillStyle='#fff';ctx.fillText('بۆ دانانی وێنە لێرە دابگرە',W/2,ph-56)}}
    const fd=ctx.createLinearGradient(0,ph*.55,0,ph);fd.addColorStop(0,b.deep+'00');fd.addColorStop(1,b.deep);ctx.fillStyle=fd;ctx.fillRect(0,ph*.55,W,ph*.45+2);
    const gt=ctx.createLinearGradient(0,0,0,240);gt.addColorStop(0,'rgba(0,0,0,.4)');gt.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=gt;ctx.fillRect(0,0,W,240);
    ctx.save();ctx.beginPath();ctx.rect(0,ph,W,H-ph);ctx.clip();deco(k);ctx.restore();
    brandMark(b,k);
    const c=CC[g.cc],ct=g.chip.trim()||p.head.trim()||(gold?'نرخی زێڕ':'نرخی دۆلار'),chH=chip(ct,W-P,ph-150,c?c[1]:'#ffffff',c?'#ffffff':'#c4162f',42);hit('gchip',W/2,ph-150,W/2-P,chH);
    const rows=bodyT(p).split('\n').map(s=>s.trim()).filter(s=>s&&!s.startsWith('#')),n=Math.min(rows.length,1+Math.floor((H-215-(ph+110))/104));
    if(!rows.length){setT(`600 38px ${F2}`,'rgba(255,255,255,.75)','center');ctx.fillText('نرخەکان لە «دەقی خوارەوەی سەردێڕ» بنووسە، هەر نرخێک لە دێڕێک',W/2,ph+60)}
    else{let z=Math.round(118*g.hs/100);setT(`800 ${z}px ${F1}`,'#fff');while(z>48&&ctx.measureText(rows[0]).width>W-2*P){z-=4;ctx.font=`800 ${z}px ${F1}`}ctx.fillText(rows[0],W-P,ph+40);
      rows.slice(1,n).forEach((r,i)=>{const y=ph+130+i*104;ctx.fillStyle='rgba(255,255,255,.1)';rr(P,y,W-2*P,88,18);ctx.fill();
        const m=r.match(/^(.*?)\s*[:=]\s*(.+)$/)||r.match(/^(.*?)[\s:]*(?:ب[ەه]\s+)?([$€]?\s?[0-9٠-٩][0-9٠-٩,.]*(?:\s?[$€])?(?:\s*(?:دینار|دۆلار|IQD|USD))?)$/),lab=m&&m[1].trim()?m[1].trim():r,val=m&&m[1].trim()?m[2].trim():'';
        let s1=40;setT(`700 ${s1}px ${F1}`,'#fff');while(s1>24&&ctx.measureText(lab).width>W-2*P-(val?420:60)){s1-=2;ctx.font=`700 ${s1}px ${F1}`}ctx.fillText(lab,W-P-30,y+46);
        if(val){let s2=48;setT(`800 ${s2}px ${F1}`,b.acc===b.main?'#fff':b.acc,'left');while(s2>26&&ctx.measureText(val).width>380){s2-=2;ctx.font=`800 ${s2}px ${F1}`}ctx.fillText(val,P+30,y+46)}})}
    hit('gbody',P,ph,W-2*P,H-ph-200);footer(p,1)},
