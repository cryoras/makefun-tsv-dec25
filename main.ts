import f from'fs'
let{MAKEFUN_INPUT_DIR:a,MAKEFUN_OUTPUT_DIR:b}=process.env,c=f.readdirSync(a)[0],d=e=>e.split('\t')[1].replace(/\d+/g,g=>g.padStart(99,0))
f.writeFileSync(b+'/'+c.slice(0,-2)+'out',(f.readFileSync(a+'/'+c)+'').slice(0,-1).split('\n').sort((x,y)=>(d(x)>d(y))-(d(x)<d(y))).join('\n')+'\n')