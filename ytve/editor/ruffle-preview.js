(async function(){
 const mount=document.getElementById('archive-flash-mount');
 if(!mount)return;
 const report=document.createElement('div'); report.setAttribute('role','status'); mount.parentElement.insertAdjacentElement('afterend',report);
 function status(s){report.textContent=s;console.info('[Archive Flash] '+s);}
 try {
  status('Starting Ruffle (diagnostic preview, no media loaded)');
  const player=window.RufflePlayer.newest().createPlayer();
  player.id='preview-swf'; player.style.width='100%';player.style.height='100%';mount.append(player);
  mount.parentElement.classList.remove('hidden-player');
  await player.ruffle().load({url:new URL('watch_as3.swf',location.href).href,parameters:{enablejsapi:'1',el:'videoeditor',playerapiid:'preview'},autoplay:'off',allowScriptAccess:false});
  status('Ruffle load resolved; playback and editor bridge not verified');
 } catch(e){status('Ruffle load failed: '+String(e));console.error(e);}
})();
