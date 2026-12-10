/* Finvestro calculator PDF builder: creates a one-page A4 PDF in the browser (no external library). */
(function(root){
var W=595,H=842;
var HR=[278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584];
var HB=[278,333,474,556,556,889,722,238,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,333,333,584,584,584,611,975,722,722,722,722,667,611,778,722,278,556,722,611,833,722,778,667,778,722,667,611,722,667,944,667,667,611,333,278,333,584,556,333,556,611,556,611,556,333,611,611,278,278,556,278,889,611,611,611,611,389,556,333,611,556,778,556,556,500,389,280,389,584];
function sw(s,size,bold){var t=bold?HB:HR,w=0,i,c;for(i=0;i<s.length;i++){if(s.charCodeAt(i)===149){w+=350;continue}c=s.charCodeAt(i)-32;w+=(c>=0&&c<95)?t[c]:556}return w*size/1000}
function A(s){s=String(s==null?'':s);s=s.replace(/\u20B9\s*/g,'Rs. ').replace(/[\u2212\u2013\u2014]/g,'-').replace(/[\u2018\u2019]/g,"'").replace(/[\u201C\u201D]/g,'"').replace(/\u2022/g,'\u0095').replace(/\u25CF/g,'-').replace(/\u00A0/g,' ');return s.replace(/[^\x20-\x7E\u0095]/g,'?')}
function esc(s){return s.replace(/\\/g,'\\\\').replace(/\(/g,'\\(').replace(/\)/g,'\\)')}
function col(h){var r=parseInt(h.substr(1,2),16)/255,g=parseInt(h.substr(3,2),16)/255,b=parseInt(h.substr(5,2),16)/255;return r.toFixed(3)+' '+g.toFixed(3)+' '+b.toFixed(3)}
function wrap(s,size,bold,maxw){var words=A(s).split(' '),lines=[],cur='',i,t;for(i=0;i<words.length;i++){t=cur?cur+' '+words[i]:words[i];if(sw(t,size,bold)>maxw&&cur){lines.push(cur);cur=words[i]}else cur=t}if(cur)lines.push(cur);return lines}
function build(o){
 var ops=[],NAVY='#1e3a8a',GREY='#555555',iw=o.logo?o.logoW:0,ih=o.logo?o.logoH:0;
 function rect(x,yt,w,h,fill){ops.push(col(fill)+' rg '+x.toFixed(2)+' '+(H-yt-h).toFixed(2)+' '+w.toFixed(2)+' '+h.toFixed(2)+' re f')}
 function line(x1,yt,x2,color,wd){ops.push(col(color)+' RG '+(wd||0.6)+' w '+x1+' '+(H-yt)+' m '+x2+' '+(H-yt)+' l S')}
 function text(x,yt,s,size,bold,color,align){s=A(s);var xx=align==='r'?x-sw(s,size,bold):x;ops.push('BT /'+(bold?'F2':'F1')+' '+size+' Tf '+col(color||'#222222')+' rg '+xx.toFixed(2)+' '+(H-yt-size*0.85).toFixed(2)+' Td ('+esc(s)+') Tj ET')}
 var y;
 if(o.logo){var lw=150,lh=lw*ih/iw;ops.push('q '+lw+' 0 0 '+lh.toFixed(2)+' 40 '+(H-30-lh).toFixed(2)+' cm /Im1 Do Q')}else text(40,40,'finvestro',24,true,NAVY);
 if(o.mfd){
  text(555,30,'Calculator by finvestro.com',11,true,NAVY,'r');
  text(555,45,'AMFI Registered Mutual Fund Distributor',9,false,GREY,'r');
  text(555,58,'Free \u2022 No login \u2022 No sign-up',9,false,GREY,'r');
  text(555,72,'finvestro.com/calculators.html',9,false,GREY,'r');
 }else{
  text(555,30,'Finvestro - The Investment Hub',11,true,NAVY,'r');
  text(555,45,'AMFI Registered Mutual Fund Distributor',9,false,GREY,'r');
  text(555,58,'ARN-318624',10,true,'#222222','r');
  text(555,72,'Mobile: +91 8432846674 (Arun) | +91 9166646162 (Hitesh)',9,false,GREY,'r');
  text(555,85,'finvestro.com@gmail.com | finvestro.com',9,false,GREY,'r');
 }
 rect(40,108,515,3,NAVY);
 text(40,124,'INVESTMENT ILLUSTRATION',17,true,NAVY);
 text(40,148,o.plan,12,true,'#3b82f6');
 rect(40,170,515,52,'#f3f6fb');
 if(o.mfd){
  text(52,178,'Prepared for',9,false,GREY);
  text(52,192,o.name||'Client',11,true,'#222222');
 }else{
  text(52,178,'Prepared for: '+(o.name||'-'),10,true,'#222222');
  text(52,194,'Mobile: '+(o.mobile||'-'),10,false,'#222222');
 }
 text(543,178,'Date: '+o.date,10,false,'#222222','r');
 text(543,194,'Reference: '+o.ref,10,false,'#222222','r');
 y=240;text(40,y,'Your inputs',11,true,NAVY);line(40,y+16,555,NAVY,0.8);y+=22;
 o.inputs.forEach(function(r,i){if(i%2===0)rect(40,y-3,515,20,'#f8f9fb');text(50,y,r[0],10,false,'#222222');text(545,y,r[1],10,true,'#222222','r');y+=20});
 y+=10;text(40,y,'Estimated result',11,true,NAVY);line(40,y+16,555,NAVY,0.8);y+=24;
 rect(40,y,515,52,NAVY);text(54,y+9,o.mainLabel,9.5,false,'#cfe0ff');text(54,y+24,o.mainValue,20,true,'#ffffff');y+=62;
 o.rows.forEach(function(r,i){if(i%2===0)rect(40,y-3,515,20,'#f8f9fb');text(50,y,r[0],10,false,'#222222');text(545,y,r[1],10,true,'#222222','r');y+=20});
 y+=8;text(40,y,'Notes',10,true,NAVY);y+=14;
 wrap(o.note+' The return, inflation and period used here are assumptions entered by the user.',9,false,510).forEach(function(l){text(40,y,l,9,false,'#444444');y+=12});
 y+=8;
 var dis='Mutual fund investments are subject to market risks. Read all scheme related documents carefully. This is an illustration based on the inputs and assumed returns shown above. It is not a promise or guarantee of returns and it is not investment advice. Actual returns will vary.'+(/term/i.test(o.plan)?' Insurance is the subject matter of solicitation.':'')+(o.mfd?' Calculator provided by Finvestro (finvestro.com).':' Finvestro is an AMFI Registered Mutual Fund Distributor (ARN-318624) and is not a SEBI Registered Investment Adviser.');
 var dl=wrap(dis,8,false,495),bh=dl.length*11+26;
 rect(40,y,515,bh,'#fff7e0');text(50,y+7,'Important',9,true,'#7a4b00');dl.forEach(function(l,i){text(50,y+20+i*11,l,8,false,'#444444')});
 line(40,792,555,'#cccccc',0.5);
 if(o.mfd){
  text(40,799,'Generated at finvestro.com/calculators.html. Valid only for the inputs shown above.',8,false,'#777777');
 }else{
  text(40,799,'Finvestro - The Investment Hub | finvestro.com',8,false,'#777777');
  text(40,811,'Generated at finvestro.com/calculators.html. Valid only for the inputs shown above.',8,false,'#777777');
 }
 var parts=[],off=[],len=0;
 function enc(s){var a=new Uint8Array(s.length),i;for(i=0;i<s.length;i++)a[i]=s.charCodeAt(i)&255;return a}
 function push(b){parts.push(b);len+=b.length}
 function str(s){push(enc(s))}
 function obj(n,s){off[n]=len;str(n+' 0 obj\n'+s+'\nendobj\n')}
 push(new Uint8Array([37,80,68,70,45,49,46,52,10,37,226,227,207,211,10]));
 obj(1,'<< /Type /Catalog /Pages 2 0 R >>');obj(2,'<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
 obj(3,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >>'+(o.logo?' /XObject << /Im1 6 0 R >>':'')+' >> /Contents 7 0 R >>');
 obj(4,'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
 obj(5,'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
 if(o.logo){off[6]=len;str('6 0 obj\n<< /Type /XObject /Subtype /Image /Width '+iw+' /Height '+ih+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+o.logo.length+' >>\nstream\n');push(o.logo);str('\nendstream\nendobj\n')}else obj(6,'null');
 var cs=ops.join('\n');off[7]=len;str('7 0 obj\n<< /Length '+cs.length+' >>\nstream\n'+cs+'\nendstream\nendobj\n');
 var x=len,i,p;str('xref\n0 8\n0000000000 65535 f \n');
 for(i=1;i<=7;i++){p=String(off[i]);while(p.length<10)p='0'+p;str(p+' 00000 n \n')}
 str('trailer\n<< /Size 8 /Root 1 0 R >>\nstartxref\n'+x+'\n%%EOF\n');
 var out=new Uint8Array(len),pos=0;parts.forEach(function(b){out.set(b,pos);pos+=b.length});return out}
root.FinPDF={build:build,_sw:sw,_A:A,_HR:HR,_HB:HB};
if(typeof module!=='undefined')module.exports=root.FinPDF;
})(typeof window!=='undefined'?window:globalThis);
