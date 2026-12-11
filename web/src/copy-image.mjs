import {mediaURL} from './cloud.mjs';
export async function imagePNG(scope,item){
 const resource=await mediaURL(scope,item);
 try{
  const bitmap=new Image();bitmap.crossOrigin='anonymous';await new Promise((resolve,reject)=>{bitmap.onload=resolve;bitmap.onerror=()=>reject(Error('The original image could not be loaded.'));bitmap.src=resource.url;});
  try{const c=item.crop||{x:0,y:0,w:1,h:1};const canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(bitmap.width*c.w));canvas.height=Math.max(1,Math.round(bitmap.height*c.h));const ctx=canvas.getContext('2d');if(!ctx)throw Error('Image copying is unavailable.');ctx.drawImage(bitmap,bitmap.width*c.x,bitmap.height*c.y,bitmap.width*c.w,bitmap.height*c.h,0,0,canvas.width,canvas.height);return await new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error('Image conversion failed.')),'image/png'));}finally{bitmap.close?.();}
 }finally{if(resource.local)URL.revokeObjectURL(resource.url);}
}
export function copyImage(scope,item){
 if(!navigator.clipboard?.write||typeof ClipboardItem==='undefined')return Promise.reject(Error('Image copying is unavailable. Download the image instead.'));
 // Start clipboard.write synchronously inside the click: Safari requires user activation.
 return navigator.clipboard.write([new ClipboardItem({'image/png':imagePNG(scope,item)})]);
}
