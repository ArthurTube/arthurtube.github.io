/* Offline compatibility: bind the existing archived button, no new controls. */
(function(){
  'use strict';
  const button=document.getElementById('publish-button');
  if(!button || window.archiveEditorStartup!=='initialized' || !window.yt || !yt.www || !yt.www.editor || typeof yt.www.editor.publishVideo!=='function')return;
  if(button.dataset.archivePublishBound==='1')return;
  button.dataset.archivePublishBound='1';
  button.addEventListener('click',function(event){
    event.preventDefault();
    yt.www.editor.publishVideo();
  });
})();
