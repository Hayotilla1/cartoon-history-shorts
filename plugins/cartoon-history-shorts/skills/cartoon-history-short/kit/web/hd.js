// high-resolution layer: scenes are written for 1080x1920, every full-frame canvas is really Q times larger
window.Q=+(new URLSearchParams(location.search).get('q')||1);
{const p=CanvasRenderingContext2D.prototype,st=p.setTransform,di=p.drawImage;
 p.setTransform=function(a,b,c,d,e,f){const q=this.canvas.__q;if(!q||typeof a!=='number')return a===undefined?st.call(this):typeof a==='number'?st.call(this,a,b,c,d,e,f):st.call(this,a);return st.call(this,a*q,b*q,c*q,d*q,e*q,f*q)};
 p.drawImage=function(i,x,y,...r){if(i.__q&&r.length===0)return di.call(this,i,x,y,1080,1920);return di.call(this,i,x,y,...r)}}
window.FPS=+(new URLSearchParams(location.search).get('fps')||30);
