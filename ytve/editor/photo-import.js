// Local compatibility layer; archived editor bundle remains untouched.
(() => {
 const input=document.createElement('input'); input.type='file'; input.accept='image/jpeg,image/png,image/webp'; input.multiple=true; input.hidden=true; document.body.append(input);
 const status=document.createElement('p'); status.setAttribute('role','status'); const button=document.querySelector('.mediapicker-load-photos'); if(button) button.parentElement.append(status);
 document.addEventListener('click',e=>{if(e.target.closest('.mediapicker-load-photos')){e.preventDefault();e.stopImmediatePropagation();input.click();}},true);
 input.addEventListener('change',async()=>{try{for(const file of input.files){const data=await new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=reject;r.readAsDataURL(file);}); const res=await fetch('/local_photo_import',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:file.name,data})});const result=await res.json();if(!res.ok)throw Error(result.error);window.archivePhotoAdd(result.images);}status.textContent='Photos imported. Use the original + button to add them to the timeline.';}catch(e){status.textContent='Import failed: '+e.message;}finally{input.value='';}});
})();
