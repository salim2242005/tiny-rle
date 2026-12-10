f=require('fs'),d=f.readdirSync('/input')[0]
f.writeFileSync('/output/'+d.slice(0,-2)+'out',(''+f.readFileSync('/input/'+d)).replace(/^\d+\n|(.)\1*/g,(m,c)=>c?m.length+c:''))
