import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const source=fs.readFileSync(new URL('../web/app.js',import.meta.url),'utf8');
const helpers=source.slice(source.indexOf('function isHeic('),source.indexOf('// Keep dragged files'));
function setup({multiple=true,accept='image/jpeg,image/png',busy=0}={}){
 const events={},messages=[],calls=[];
 const zone={dataset:{},classList:{add(){},remove(){}},insertBefore(){},addEventListener(k,f){events[k]=f;}};
 const input={multiple,accept,closest:()=>zone,onchange:async e=>calls.push(e.target.files)};
 const ctx=vm.createContext({document:{querySelectorAll:()=>[input],createElement:()=>({})},uploading:busy,toast:m=>messages.push(m)});
 vm.runInContext(helpers+';enableDropUploads();enableDropUploads();',ctx);
 const drop=files=>events.drop({preventDefault(){},dataTransfer:{files}});
 return{drop,messages,calls,zone};
}
const jpg={name:'foto.jpg',type:'image/jpeg',size:1024};
test('dropped files use the existing upload handler and support multiple photos',async()=>{const s=setup();await s.drop([jpg,{...jpg,name:'tweede.jpg'}]);assert.equal(s.calls.length,1);assert.equal(s.calls[0].length,2);assert.equal(s.zone.dataset.dropReady,'true');});
test('single-image fields reject multiple files without uploading',async()=>{const s=setup({multiple:false});await s.drop([jpg,jpg]);assert.equal(s.calls.length,0);assert.match(s.messages[0],/één bestand/);});
test('drop validation rejects wrong file types and files over 20 MB',async()=>{for(const file of [{name:'script.html',type:'text/html',size:100},{...jpg,size:21*1024*1024}]){const s=setup();await s.drop([file]);assert.equal(s.calls.length,0);assert.equal(s.messages.length,1);}});
test('busy uploads and empty drops do not start another upload',async()=>{const s=setup({busy:1});await s.drop([jpg]);assert.equal(s.calls.length,0);const empty=setup();await empty.drop([]);assert.equal(empty.calls.length,0);});

test('HEIC extension and MIME are accepted for image drops even with missing MIME',async()=>{for(const file of [{name:'IMG_1234.HEIC',type:'',size:1024},{name:'photo',type:'image/heic',size:1024}]){const s=setup();await s.drop([file]);assert.equal(s.calls.length,1);}});

test('HEIC cover photos convert to JPEG using native decoding or the fallback decoder',async()=>{
 for(const native of [true,false]){
  let fallbackCalls=0;
  const jpeg=new Blob(['jpeg'],{type:'image/jpeg'});
  const ctx=vm.createContext({Blob,File,setTimeout,clearTimeout,toast(){},createImageBitmap:async()=>{if(!native)throw Error('unsupported');return{width:20,height:30,close(){}};},document:{createElement:()=>({getContext:()=>({drawImage(){}}),toBlob:callback=>callback(jpeg)})},window:{heic2any:async()=>{fallbackCalls++;return jpeg;}}});
  vm.runInContext(helpers+';this.prepare=preparePhoto;',ctx);
  const result=await ctx.prepare(new File(['heic'],'IMG_1234.HEIC',{type:'image/heic'}));
  assert.equal(result.name,'IMG_1234.jpg');assert.equal(result.type,'image/jpeg');assert.equal(fallbackCalls,native?0:1);
 }
});
