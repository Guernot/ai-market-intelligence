'use strict';
const fs=require('node:fs'),MI=require('../web/engine.js'),demo=require('../web/demo.js').dataset;
try {
 const argv=process.argv.slice(2),i=argv.indexOf('--file');if(i!==-1&&!argv[i+1])throw new Error('Missing --file path');
 const data=MI.validate(i===-1?demo:JSON.parse(fs.readFileSync(argv[i+1],'utf8')));
 const ranks=MI.rank(data),m=argv.indexOf('--market');if(m!==-1&&!argv[m+1])throw new Error('Missing --market value');
 const rows=MI.filter(ranks,m!==-1?{market:argv[m+1]}:{});
 process.stdout.write(argv.includes('--csv')?MI.csv(rows):JSON.stringify({...MI.brief(rows,data.asOf,data.mode),ranking:rows.map(r=>({id:r.id,title:r.title,market:r.market,score:r.score,confidence:r.evidence.confidence,recommendation:r.recommendation,evidenceIds:r.evidence.countedIds}))},null,2)+'\n');
} catch(e){console.error(e.message);process.exitCode=1}
