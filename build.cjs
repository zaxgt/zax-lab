// Each project owns its source. Pin exact revisions for repeatable builds.
const fs=require('node:fs/promises')
const apps=[
  {
    "slug": "framecast-studio",
    "commit": "51c9462314c4f2019426eef3d019f1a0de4e9900"
  },
  {
    "slug": "chroma-harvest",
    "commit": "f47e04e1ec3fd660ede7313503d267f586e4abb9"
  },
  {
    "slug": "wave-splice",
    "commit": "4940195586a374d8be69faee2c593b751b60923c"
  },
  {
    "slug": "plotpress",
    "commit": "4bc5e422b6b0d943e0c9d6d2d06002508695ec85"
  },
  {
    "slug": "diff-lens",
    "commit": "63f7ba101d2ad962a24e807de4bbc2aa5c9e795f"
  },
  {
    "slug": "bitloom",
    "commit": "cfe83cbf6ac4a880a814e5cb7963040ddf349211"
  },
  {
    "slug": "typeorbit",
    "commit": "2ab44b6d9d142c6b104d71b69143266d06213807"
  },
  {
    "slug": "gravity-thread"
  }
]
async function build(){
 await fs.mkdir('dist',{recursive:true})
 await fs.copyFile('gallery.html','dist/index.html')
 for(const {slug,commit} of apps){
  let html
  if(commit){
   const url='https://raw.githubusercontent.com/zaxgt/'+slug+'/'+commit+'/index.html'
   const response=await fetch(url,{signal:AbortSignal.timeout(30000)})
   if(!response.ok)throw Error(slug+' '+response.status)
   html=await response.text()
  }else html=await fs.readFile('index.html','utf8')
  if(!html.includes('<script>')||!html.includes('</html>'))throw Error('Missing app: '+slug)
  new (require('node:vm').Script)(html.split('<script>')[1].split('</script>')[0])
  await fs.mkdir('dist/'+slug,{recursive:true})
  await fs.writeFile('dist/'+slug+'/index.html',html)
  console.log('Built '+slug)
 }
}
build().catch(err=>{console.error(err);process.exitCode=1})