import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import puppeteer from 'puppeteer-core';
import { startServer } from '../../tools/serve.mjs';
import { acharNavegador } from '../../tools/navegador.mjs';

const root=path.resolve('.');
const project=path.join(root,'projects','nao-entre-em-casa');
const out=path.join(project,'render');
fs.mkdirSync(out,{recursive:true});
const browserPath=acharNavegador();
if(!browserPath) throw new Error('Chrome/Edge não encontrado.');
const {server,port}=await startServer(0);
const browser=await puppeteer.launch({executablePath:browserPath,headless:'new',args:['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--hide-scrollbars'],defaultViewport:{width:720,height:1280,deviceScaleFactor:1}});
try{
 const page=await browser.newPage();
 page.on('console',m=>{if(m.type()==='error') console.error('[browser]',m.text())});
 await page.setViewport({width:720,height:1280,deviceScaleFactor:1});
 await page.goto('http://localhost:'+port+'/projects/nao-entre-em-casa/fato.html',{waitUntil:'load'});
 await page.waitForFunction('typeof window.renderAt === "function"');
 const preview=path.join(out,'quadro-chave.png');
 await page.evaluate(()=>window.renderAt(3.0));
 await page.screenshot({path:preview,type:'png'});
 console.log('Quadro-chave:',preview);
 const wav=path.join(project,'narracao.wav');
 const mp4=path.join(out,'FATO-OCULTO-NAO-ENTRE-EM-CASA.mp4');
 const fps=24,duration=46.05,total=Math.ceil(fps*duration);
 const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate',String(fps),'-vcodec','mjpeg','-i','pipe:0','-i',wav,'-vf','scale=1080:1920:flags=lanczos,format=yuv420p','-c:v','libx264','-preset','veryfast','-crf','20','-r','30','-c:a','aac','-b:a','192k','-af','afade=t=out:st=45.2:d=0.85','-t',String(duration),'-movflags','+faststart',mp4],{stdio:['pipe','ignore','inherit']});
 const done=new Promise((resolve,reject)=>{ff.on('close',c=>c===0?resolve():reject(new Error('ffmpeg exit '+c)));});
 const start=Date.now();
 for(let i=0;i<total;i++){
  const t=Math.min(duration,i/fps);
  await page.evaluate(t=>window.renderAt(t),t);
  const buf=await page.screenshot({type:'jpeg',quality:88,optimizeForSpeed:true});
  if(!ff.stdin.write(buf)) await new Promise(r=>ff.stdin.once('drain',r));
  if(i%120===0||i===total-1) console.log('Render '+(i+1)+'/'+total+' ('+Math.round((i+1)/total*100)+'%)');
 }
 ff.stdin.end(); await done;
 console.log('VIDEO_OK '+mp4+' '+(fs.statSync(mp4).size/1e6).toFixed(1)+'MB elapsed '+Math.round((Date.now()-start)/1000)+'s');
}finally{await browser.close().catch(()=>{});server.close();}
