import fs from 'node:fs'
import path from 'node:path'
const read=f=>fs.readFileSync(f,'utf8'),json=f=>JSON.parse(read(f)),theme=json('theme.json')
const root=(process.env.BASE_URL||'https://duchuytony3-pixel.github.io/hilton-cards').replace(/\/+$/,'')+'/'
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
function asset(s){
 const f=s.replace(/^\//,'')
 if(!f.startsWith('assets/')||f.includes('..')||f.includes('\\')||!fs.statSync(f).isFile())throw Error('Kiểm tra ảnh '+f)
 return f.split('/').map(encodeURIComponent).join('/')
}
for(let key of ['ink','paper'])if(!/^#[a-f0-9]{6}$/i.test(theme[key]))throw Error('Mã màu không hợp lệ')
const html=read('template/card.html')
const stage=fs.mkdtempSync('.preview-')
fs.cpSync('assets',stage+'/assets',{recursive:true})
for(const f of ['app.js','style.css'])fs.copyFileSync('template/'+f,stage+'/'+f)
let links=[]
for(const file of fs.readdirSync('cards').filter(n=>n.endsWith('.json'))){
 const c=json('cards/'+file),id=file.slice(0,-5)
 if(!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)||!c.first?.trim()||id!==c.code)throw Error('Kiểm tra mã thiệp và tên trong '+file)
 const title=esc(c.shareTitle||'Happy Engagement'),desc=esc(c.description||c.noteEn||''),img=new URL(asset(c.image||theme.preview),root).href
 const data=JSON.stringify({code:id,en:[c.titleEn||'Congratulations!',c.noteEn||''],language:c.language||'vi',rain:c.rain!==false}).replaceAll('<','\\u003c')
 const vars={names:[c.first,c.second].filter(Boolean).map(esc).join(' <em>&amp;</em> '),titleVi:esc(c.titleVi||'Chúc mừng!'),noteVi:esc(c.noteVi||''),logo:asset(theme.logo),logoName:esc(theme.logoName),blue:asset(theme.blue),white:asset(theme.white),data}
 const url=root+'cards/'+id+'/'
 links.push(url)
 for(let route of ['cards/'+id,...id==='engagement'?['','engagement']:[]]){
 const base=route?'../'.repeat(route.split('/').length):'./'
 const meta=`<base href="${base}"><title>${title}</title>
<meta name="robots" content="noindex"><meta name="description" content="${desc}">
<meta property="og:url" content="${esc(url)}"><meta property="og:type" content="website">
<meta name="twitter:card" content="summary_large_image">
${Object.entries({title,description:desc,image:esc(img)}).map(([k,v])=>`<meta property="og:${k}" content="${v}"><meta name="twitter:${k}" content="${v}">`).join('\n')}
<style>:root{--paper:${theme.paper};--ink:${theme.ink};--back:url("${asset(theme.background)}")}</style>`
 const dest=path.join(stage,route)
 fs.mkdirSync(dest,{recursive:true})
 fs.writeFileSync(dest+'/index.html',html.replace('<!--META-->',()=>meta).replace(/\{\{(\w+)\}\}/g,(_,k)=>vars[k]))
 }
}
if(!links.length)throw Error('Cần ít nhất một thiệp')
if(!fs.existsSync(stage+'/index.html'))fs.writeFileSync(stage+'/index.html','<!doctype html><title>Greeting cards</title><p>Vui lòng mở đường dẫn riêng trên thiệp.</p>')
if(fs.existsSync('dist')){
 if(!fs.existsSync('dist/.nojekyll'))throw Error('Thư mục dist đã có dữ liệu khác')
 fs.rmSync('dist',{recursive:true})
}
fs.writeFileSync(stage+'/.nojekyll','')
fs.renameSync(stage,'dist')
console.log(links.join('\n'))
if(process.env.GITHUB_STEP_SUMMARY)fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY,links.map(x=>'- <'+x+'>').join('\n'))
