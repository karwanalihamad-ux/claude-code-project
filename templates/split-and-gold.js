  split(p,b,k){const img=photoFor(p),pw=Math.round(W*.5),fw=W-pw;ctx.fillStyle=b.deep;ctx.fillRect(0,0,W,H);
    if(img)cover(img,0,0,fw,H,p.g);else{ctx.save();ctx.beginPath();ctx.rect(0,0,fw,H);ctx.clip();ctx.fillStyle=b.main;ctx.fillRect(0,0,fw,H);deco(k);ctx.restore();hit('bg',0,0,fw,H);if(PHTXT){setT(`600 34px ${F2}`,'rgba(255,255,255,.8)','center');ctx.fillText('بۆ دانانی وێنە لێرە دابگرە',fw/2,H/2)}}
    const gr=ctx.createLinearGradient(fw,0,W,H);gr.addColorStop(0,b.deep);gr.addColorStop(1,b.main);ctx.fillStyle=gr;ctx.fillRect(fw,0,pw,H);ctx.fillStyle=b.acc;ctx.fillRect(fw,0,10,H);
    const L=logos[k];let y=80;
    if(L){const h=110,w=Math.min(pw-140,L.width*h/L.height);ctx.drawImage(L,W-P-w,y,w,w*L.height/L.width);y+=w*L.height/L.width+50}else{setT(`700 32px ${F1}`,'rgba(255,255,255,.9)');ctx.fillText(b.name,W-P,y+24);y+=90}
    chipF(p,b,p.label.trim()||'هەواڵ',y,34);y+=34*1.9+50;
    headline(p,W-P,y,pw-130,6,76,44,1.45,'#fff');
    const ft=p.g.ft.trim()||(!p.g.ns&&p.src.trim()?'سەرچاوە: '+p.src.trim():'');let z=30;setT(`600 ${z}px ${F2}`,'rgba(255,255,255,.85)');while(z>20&&ctx.measureText(ft).width>pw-130){z-=2;ctx.font=`600 ${z}px ${F2}`}
    ctx.fillStyle='rgba(255,255,255,.3)';ctx.fillRect(fw+50,H-190,pw-50-P,2);setT(`600 ${z}px ${F2}`,'rgba(255,255,255,.85)');if(ft)ctx.fillText(ft,W-P,H-135);hit(p.g.ft.trim()?'gft':'esrc',fw+40,H-180,pw-40,70);
    if(!p.g.nd){setT(`600 30px ${F2}`,'rgba(255,255,255,.7)');ctx.fillText(fmtDate(p.date||S.day),W-P,H-80)}},
  gold(p,b,k){bgGrad(b);const gl=ctx.createRadialGradient(W/2,H*.6,0,W/2,H*.6,W*.8);gl.addColorStop(0,'rgba(255,196,90,.34)');gl.addColorStop(1,'rgba(255,196,90,0)');ctx.fillStyle=gl;ctx.fillRect(0,0,W,H);hit('bg',0,0,W,H);
    for(let i=0;i<3;i++){const x=W*(.5+i*.15),yy=H*(.12+i*.05);ctx.beginPath();ctx.moveTo(x,yy);ctx.lineTo(x+W*.32,yy-H*.04);ctx.lineTo(x+W*.38,yy+H*.05);ctx.lineTo(x+W*.06,yy+H*.09);ctx.closePath();ctx.fillStyle='rgba(255,255,255,.05)';ctx.fill()}
    brandMark(b,k);
    const by=210,bh=124,bx=W*.3;ctx.fillStyle=b.acc;ctx.fillRect(bx,by,W-bx,bh);const tt=p.head.trim()||'نرخی زێڕ';let z=Math.round(76*p.g.hs/100);setT(`800 ${z}px ${F1}`,b.accInk);while(z>34&&ctx.measureText(tt).width>W-bx-P-40){z-=3;ctx.font=`800 ${z}px ${F1}`}ctx.fillText(tt,W-P,by+bh/2+4);hit('ehead',bx,by,W-bx,bh);
    if(p.g.chip.trim()){setT(`600 34px ${F2}`,'rgba(255,255,255,.85)','left');ctx.fillText(p.g.chip.trim(),P,by+bh/2+4);hit('gchip',P,by,bx-P,bh)}
    const rows=bodyT(p).split('\n').map(s=>s.trim()).filter(s=>s&&!s.startsWith('#')).slice(0,7),top=400,bot=H-200,rh=Math.min(128,(bot-top)/Math.max(1,rows.length));
    rows.forEach((r,i)=>{const y=top+i*rh;ctx.fillStyle=i%2?'rgba(255,255,255,.07)':'rgba(255,255,255,.13)';rr(P,y,W-2*P,rh-16,20);ctx.fill();
      const m=r.match(/^(.*?)[\s:]*(?:ب[ەه]\s+)?([$€]?\s?[0-9٠-٩][0-9٠-٩,.]*(?:\s?[$€])?(?:\s*(?:دینار|دۆلار|IQD|USD))?)$/),lab=m&&m[1].trim()?m[1].trim():r,val=m&&m[1].trim()?m[2].trim():'',cy=y+(rh-16)/2+2;
      let s1=Math.min(44,rh*.38);setT(`800 ${s1}px ${F1}`,'#fff');const room=W-2*P-60-(val?380:0);while(s1>24&&ctx.measureText(lab).width>room){s1-=2;ctx.font=`800 ${s1}px ${F1}`}ctx.fillText(lab,W-P-30,cy);
      if(val){let s2=Math.min(58,rh*.48);setT(`800 ${s2}px ${F1}`,b.acc===b.main?'#fff':b.acc,'left');ctx.direction='ltr';while(s2>28&&ctx.measureText(val).width>360){s2-=2;ctx.font=`800 ${s2}px ${F1}`}ctx.fillText(val,P+30,cy)}});
    if(!rows.length){setT(`600 36px ${F2}`,'rgba(255,255,255,.75)','center');ctx.fillText('نرخەکان لە کەپشن بنووسە، هەر نرخێک لە دێڕێک',W/2,H/2)}
    hit('gbody',P,top,W-2*P,bot-top);footer(p,1)},
