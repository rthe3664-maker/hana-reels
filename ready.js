// Original ready-made people. Sam Hana.
export const READY=[
['Gods',[
'sola skin=tan hair=yellow tips=orange style=flame eyes=orange wear=divine top=white legs=white shoes=yellow accent=orange extra=sunring,marks,shine voice=god',
'raiko skin=blue hair=white tips=cyan style=spiky eyes=cyan wear=battle top=navy legs=navy accent=cyan extra=orbs,shine,horns voice=villain',
'ignis skin=tan hair=red tips=yellow style=mohawk eyes=red wear=battle top=red legs=black accent=orange extra=flames,shine,marks voice=god']],
['Anime heroes and villains',[
'shin skin=light hair=black tips=red style=messy eyes=red wear=ninja top=black legs=black accent=red extra=scarf,chain,blush voice=tough',
'aria skin=peach hair=blond style=long eyes=blue wear=armor top=grey legs=navy accent=yellow extra=lashes,blush,ribbon,chain voice=woman',
'vex skin=grey hair=purple tips=black style=spiky eyes=red wear=royal top=purple legs=black accent=yellow extra=smirk,scar,chain,cape voice=villain',
'kai skin=tan hair=green tips=black style=spiky eyes=brown wear=battle top=green legs=black accent=yellow extra=scar,chain,smirk voice=tough',
'yoru skin=light hair=black tips=purple style=long eyes=red wear=ninja top=black legs=black accent=red extra=cape,marks voice=villain',
'noir skin=grey hair=pink tips=black style=spiky eyes=red wear=battle top=black legs=black accent=red extra=smirk,chain voice=villain',
'gou skin=tan hair=black style=spiky eyes=brown wear=battle top=orange legs=navy accent=blue extra=blush voice=tough',
'shiro skin=light hair=white tips=cyan style=spiky eyes=cyan wear=battle top=white legs=navy accent=cyan extra=shine voice=hero',
'aoi skin=tan hair=blue tips=cyan style=spiky eyes=blue wear=battle top=orange legs=navy accent=yellow extra=shine voice=hero',
'ada skin=brown hair=black style=bob eyes=brown wear=student top=green legs=black accent=yellow extra=glasses,blush voice=woman',
'cole skin=light hair=brown style=short eyes=blue wear=sport top=red legs=black accent=white extra=cap voice=boy',
'basil skin=peach hair=red style=messy eyes=green wear=plaid top=red legs=navy accent=white extra=freckles,blush voice=man']],
['Old kingdom',[
'aldric skin=light hair=grey style=long eyes=blue wear=royal top=purple legs=black accent=yellow extra=cape,beard voice=king',
'elara skin=peach hair=blond style=long eyes=blue wear=royal top=pink legs=pink accent=yellow extra=tiara,lashes,blush voice=woman',
'rowan skin=tan hair=brown style=messy eyes=green wear=armor top=green legs=brown accent=brown extra=hood voice=hero',
'bram skin=tan hair=black style=short eyes=brown wear=armor top=grey legs=black accent=red extra=beard,scar voice=tough']],
['Animals',[
'babbar skin=yellow hair=orange style=mane eyes=brown wear=fur top=yellow legs=yellow accent=orange voice=monster',
'rani skin=orange hair=black style=ears eyes=green wear=fur top=orange legs=orange accent=black extra=stripes voice=woman',
'chotu skin=grey hair=grey style=ears eyes=black wear=fur top=grey legs=grey accent=pink voice=kid',
'biscuit skin=white hair=brown style=ears eyes=brown wear=fur top=white legs=white accent=brown voice=kid']]
];
export const ALL=READY.flatMap(([,l])=>l);
export const nameOf=s=>s.split(' ')[0];
export const ROWS=8;
export const picOf=s=>{const i=ALL.indexOf(s),c=i%ROWS,r=(i/ROWS)|0;return `background-position:${c/(ROWS-1)*100}% ${r/(ROWS-1)*100}%`};
