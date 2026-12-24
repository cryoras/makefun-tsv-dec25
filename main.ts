import f from'fs'
let{MAKEFUN_INPUT_DIR:i,MAKEFUN_OUTPUT_DIR:o}=process.env,n=f.readdirSync(i)[0],k=r=>r.split('\t')[1].replace(/\d+/g,d=>d.padStart(99,0))
f.writeFileSync(o+'/'+n.slice(0,-2)+'out',(f.readFileSync(i+'/'+n)+'').slice(0,-1).split('\n').sort((a,b)=>(k(a)>k(b))-(k(a)<k(b))).join('\n')+'\n')