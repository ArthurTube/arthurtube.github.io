import { render, schedule } from './render.js'

const $ = id => document.getElementById(id)
const say = message => { $('status').textContent = message }
let project
let task
let objectURL
const past = [], future = []

const db = new Promise((resolve,reject)=>{const r=indexedDB.open('ytve-web-v1',1);r.onupgradeneeded=()=>r.result.createObjectStore('data');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)});
async function storage(key,value){const d=await db;return new Promise((resolve,reject)=>{const t=d.transaction('data',value===undefined?'readonly':'readwrite');const s=t.objectStore('data');const r=value===undefined?s.get(key):s.put(value,key);t.oncomplete=()=>resolve(r.result);t.onerror=()=>reject(t.error);t.onabort=()=>reject(t.error)})}
const urls=new Map();
async function request(path,options){if(path==='/local_project'){const saved=await storage('project')||{description:'My Edited Video',videos:[],audios:[]};for(const c of [...saved.videos,...saved.audios]){const f=await storage(c.mediaId);if(!f)throw Error('Saved media missing: '+c.title);if(!urls.has(c.mediaId))urls.set(c.mediaId,URL.createObjectURL(f));c.url=urls.get(c.mediaId)}return saved}throw Error('Unsupported request')}
async function post(path,data){if(path!=='/advanced/save')throw Error('Unsupported request');await storage('project',data)}
function element(tag, text) {
  const node = document.createElement(tag)
  if (text) node.textContent = text
  return node
}
function control(row, label, initial, apply, config = {}) {
  const field = element(config.options ? 'select' : 'input')
  field.setAttribute('aria-label', label)
  if (config.options) for (const choice of config.options) field.append(new Option(choice, choice))
  else Object.assign(field, config)
  if (field.type === 'checkbox') field.checked = initial
  else field.value = initial
  field.addEventListener('change', () => {
    apply(field.type === 'checkbox' ? field.checked : field.type === 'number' ? field.valueAsNumber : field.value)
  })
  const caption = element('label', label + ' ')
  caption.append(field)
  row.append(caption)
}
function button(parent, label, action) {
  const node = element('button', label)
  node.addEventListener('click', action)
  parent.append(node)
}
function remember() {
  past.push(readProject())
  future.length = 0
}

function history(from, into) {
  if (!from.length) return
  into.push(readProject())
  project = from.pop()
  $('name').value = project.description
  redraw()
}

function seek(time) {
  $('playhead').value = Math.max(0,time).toFixed(3)
  if ($('player').readyState >= 1) $('player').currentTime = Math.min(time, $('player').duration)
}

function drawTrack() {
  const track = $('track')
  track.replaceChildren()
  const scale = Number($('zoom').value)
  const entries = project.videos.length ? schedule(project).video : []
  const audio = project.audios.map(clip => ({
    clip, start: clip.offset || 0, end: (clip.offset || 0) + (clip.end_ms - clip.start_ms)/1000
  }))
  track.style.width = Math.max(300, ...[...entries,...audio].map(entry => entry.end * scale)) + 'px'
  for (const [lane, clips] of [['videos',entries],['audios',audio]]) {
    clips.forEach((entry, index) => {
      const tile = element('button', entry.clip.title)
      tile.className = 'timeline-clip' + (lane === 'audios' ? ' audio' : '')
      tile.title = entry.clip.title
      tile.style.top = lane === 'videos' ? '0' : '2.6rem'
      tile.style.left = entry.start * scale + 'px'
      tile.style.width = Math.max(18,(entry.end-entry.start)*scale) + 'px'
      tile.draggable = lane === 'videos'
      tile.onclick = () => seek(entry.start)
      if (tile.draggable) {
        tile.ondragstart = event => event.dataTransfer.setData('application/x-timeline-index',String(index))
        tile.ondragover = event => {
          if (event.dataTransfer.types.includes('application/x-timeline-index')) event.preventDefault()
        }
        tile.ondrop = event => {
          event.preventDefault()
          const value = event.dataTransfer.getData('application/x-timeline-index')
          const from = Number(value)
          if (value && Number.isInteger(from) && from >= 0 && from < clips.length && from !== index) {
            remember()
            project.videos.splice(index,0,project.videos.splice(from,1)[0])
            redraw()
          }
        }
      }
      track.append(tile)
    })
  }
}
$('zoom').oninput = () => project && drawTrack()
$('playhead').onchange = () => seek(Number($('playhead').value))
$('undo').onclick = () => history(past,future)
$('redo').onclick = () => history(future,past)
document.addEventListener('keydown', event => {
  if (event.target.matches('input,textarea,select,[contenteditable]')) return
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase()==='z') {
    event.preventDefault()
    if (event.shiftKey) history(future,past)
    else history(past,future)
  }
})
function redraw() {
  for (const key of ['videos','audios']) {
    $(key).replaceChildren()
    const clips = project[key]
    clips.forEach((clip, index) => {
      const row = element('fieldset')
      row.append(element('legend', clip.title))
      const numeric = (label, field, fallback, min, max, step=.01) =>
        control(row, label, clip[field] ?? fallback, n => { if (Number.isFinite(n) && n >= min && n <= max) { remember(); clip[field] = n; drawTrack() } },
          {type:'number', min, max, step})
      const trim = (label, field) => control(row, label, clip[field]/1000, value => {
        const ms = Math.round(value * 1000)
        if (!Number.isFinite(ms) || (field === 'start_ms' && (ms < 0 || ms >= clip.end_ms)) ||
          (field === 'end_ms' && (ms <= clip.start_ms || (clip.type !== 'image' && ms > clip.length_ms)))) {
          say('Invalid trim for ' + clip.title)
          redraw()
          return
        }
        remember()
        clip[field] = ms
        if (clip.type === 'image') clip.length_ms = Math.max(clip.length_ms, ms)
        drawTrack()
      }, {type:'number', min:0, step:.001})
      trim('In (s)','start_ms')
      trim(clip.type === 'image' ? 'Photo end (s)' : 'Out (s)','end_ms')
      if (key === 'videos') {
        numeric('Speed (×)','speed',1,.125,8,.125)
        control(row,'Filter',clip.effects?.[0] || 'None', value => {
          remember()
          clip.effects = [value,clip.effects?.[1] || 'None']
        }, {options:OfflineEffects.names})
        control(row,'Second filter',clip.effects?.[1] || 'None', value => {
          remember()
          clip.effects = [clip.effects?.[0] || 'None',value]
        }, {options:OfflineEffects.names})
        numeric('Filter intensity','intensity',1,0,1)
        control(row,'Transition to next',clip.transition || 'None', value => { remember(); clip.transition = value; drawTrack() }, {options:['None', ...FeatureRender.transitions]})
        numeric('Overlap (s)','overlap',.5,0,10)
        control(row,'Title template',clip.titleStyle || 'None', value => { remember(); clip.titleStyle = value }, {options:FeatureRender.titles})
        control(row,'Title text',clip.text || '', value => { remember(); clip.text = value })
        numeric('Title size','fontSize',32,12,100,1)
        control(row,'Title color',clip.textColor || '#ffffff', value => { remember(); clip.textColor = value }, {type:'color'})
        if (clip.type === 'image') control(row,'Ken Burns',clip.kenBurns, value => { remember(); clip.kenBurns = value }, {type:'checkbox'})
        const splitAt = center => {
          if (center <= clip.start_ms || center >= clip.end_ms) return say('Place the playhead inside this clip')
          remember()
          const second = {...clip, start_ms:center}
          clip.end_ms = center
          clip.transition = 'None'
          clips.splice(index+1,0,second)
          redraw()
        }
        button(row,'Split at midpoint',() => splitAt(Math.floor((clip.start_ms+clip.end_ms)/2)))
        button(row,'Split at playhead',() => {
          const entry = schedule(project).video[index]
          splitAt(Math.round(clip.start_ms + (Number($('playhead').value)-entry.start)*entry.speed*1000))
        })
        numeric('Brightness', 'brightness', 100, 0, 200, 1)
        numeric('Contrast', 'contrast', 100, 0, 200, 1)
        numeric('Saturation', 'saturation', 100, 0, 300, 1)
        numeric('Temperature', 'temperature', 0, -100, 100, 1)
        numeric('Fill light', 'fillLight', 0, 0, 100, 1)
        numeric('Rotation (°)', 'rotation', 0, -360, 360, 1)
        numeric('Crop (%)', 'crop', 0, 0, 80, 1)
      } else numeric('Timeline start (s)','offset',0,0,86400)
      if (clip.type !== 'image') {
        control(row,'Mute',clip.muted, value => { remember(); clip.muted = value }, {type:'checkbox'})
        numeric('Volume','volume',key==='audios'?.3:1,0,1)
        numeric('Pan','pan',0,-1,1)
        numeric('Bass (dB)','bass',0,-24,24,1)
        numeric('Treble (dB)','treble',0,-24,24,1)
        numeric('Fade in (s)','fadeIn',0,0,86400)
        numeric('Fade out (s)','fadeOut',0,0,86400)
      }
      button(row,'Move earlier',() => { if(index) { remember(); clips.splice(index-1,0,clips.splice(index,1)[0]); redraw() } })
      button(row,'Remove',() => { remember(); clips.splice(index,1); redraw() })
      $(key).append(row)
    })
  }
  drawTrack()
}
function readProject() {
  const snapshot = structuredClone(project)
  snapshot.description = $('name').value
  return snapshot
}
async function open() {
  const data = await request('/local_project')
  past.length = future.length = 0
  project = { ...data, videos:data.videos || [], audios:data.audios || [] }
  $('name').value = project.description || 'Project'
  redraw()
  say('Saved project opened')
}
function safe(action) {
  return async () => { try { await action() } catch (error) { say(error.message) } }
}
$('open').onclick = safe(open)
$('save').onclick = safe(async () => { await post('/advanced/save', readProject()); say('Project saved') })
async function mediaLength(file) {
  const player = document.createElement(file.type.startsWith('audio/') ? 'audio' : 'video')
  const url = URL.createObjectURL(file)
  try {
    return await new Promise((resolve,reject) => {
      player.onloadedmetadata = () => resolve(Math.round(player.duration * 1000))
      player.onerror = () => reject(Error('Cannot decode ' + file.name))
      player.src = url
    })
  } finally { player.removeAttribute('src'); URL.revokeObjectURL(url) }
}
$('files').onchange = safe(async () => {
  if (!project) throw Error('Open a project first')
  try {
    for (const file of $('files').files) {
      const type=file.type.startsWith('image/')?'image':file.type.startsWith('audio/')?'audio':'video';
      const length=type==='image'?5000:await mediaLength(file);
      if(!Number.isFinite(length)||length<=0)throw Error('Invalid duration');
      const mediaId=crypto.randomUUID(); await storage(mediaId,file);
      const url=URL.createObjectURL(file);urls.set(mediaId,url);
      const item={mediaId,url,type,title:file.name,length_ms:length,start_ms:0,end_ms:length,speed:1,effects:['None'],transition:'None'};
      if (!item) throw Error('Import did not return a clip: ' + file.name)
      remember()
      project[item.type === 'audio'?'audios':'videos'].push(item)
      redraw()
    }
    say('Media imported')
  } finally { $('files').value = '' }
})
async function produce(preview) {
  if (task) return
  task = new AbortController()
  $('export').disabled = $('preview').disabled = true
  $('cancel').disabled = false
  $('download').hidden = true
  $('progress').value = 0
  say('Preparing media')
  try {
    const [x,y] = $('aspect').value.split(':').map(Number)
    const height = preview ? 180 : Number($('resolution').value)
    const width = Math.round(height*x/y/2)*2
    const bitrate = Math.max(300000, width*height*5*Number($('quality').value))
    const started = performance.now()
    const fps = Number($('fps').value)
    const result = await render(readProject(), {width,height,bitrate,fps,signal:task.signal,progress:value=> {
      $('progress').value = value
      const eta = value > 0 ? Math.ceil((performance.now()-started)/1000*(1-value)/value) : null
      say('Rendering ' + Math.floor(value*100) + '%' + (eta > 0 ? ' · about ' + eta + ' s remaining' : ''))
    }})
    if (objectURL) URL.revokeObjectURL(objectURL)
    objectURL = URL.createObjectURL(result.blob)
    $('player').src = objectURL
    $('player').hidden = false
    if (!preview) {
      $('download').href = objectURL
      const filename = $('filename').value.trim() || 'Project.mp4'
      $('download').download = /\.mp4$/i.test(filename) ? filename : filename + '.mp4'
      $('download').hidden = false
    }
    say((preview ? 'Preview ready' : 'MP4 ready') + ' · H.264 / ' + (result.codec === 'opus' ? 'Opus' : 'AAC'))
  } catch (error) {
    say(task.signal.aborted ? 'Rendering cancelled' : 'Render failed: ' + error.message)
    if (!task.signal.aborted) console.error(error)
  } finally {
    task = undefined
    $('export').disabled = $('preview').disabled = false
    $('cancel').disabled = true
  }
}
$('cancel').onclick = () => task?.abort()
$('preview').onclick = () => produce(true)
$('export').onclick = () => produce(false)
safe(open)()
