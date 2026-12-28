// ---------- the small holes in the ground: each one belongs to the country above it ----------
Object.assign(TH,{
 cvwood:{fl:R('3c3020 5c4a30 7c6844 9c8858'),wa:R('24201c 40382a 605438 8c7c50'),top:R('141a18 20302a 30483a'),st:'root',f:'dirt',dark:.36,acc:PAL.leaf},
 cvmead:{fl:R('54381f 74502c 98703e bc9458'),wa:R('38221a 5c3a26 86583a b4825a'),top:R('201418 34222a 4a343a'),st:'cave',f:'dirt',dark:.34,acc:PAL.brass},
 cvfire:{fl:R('401e24 5c2c2c 7c4038 a05c48'),wa:R('241018 441c24 6c2c2c a04838'),top:R('14080e 28101a 3c1a24'),st:'cave',f:'dirt',dark:.3,acc:PAL.fire},
 cvice:{fl:R('5c7cac 84a8d0 acc8e4 d4e8f8'),wa:R('2c4478 4c70a8 80a8d8 d0ecff'),top:R('182448 243864 385488'),st:'ice',f:'dirt',dark:.2,acc:PAL.ice},
 cvsand:{fl:R('8c5c34 b48448 d4a864 ecc88c'),wa:R('54301f 80502c b07c44 dcac68'),top:R('301a1c 4a2c24 683f2e'),st:'cave',f:'dirt',dark:.3,acc:PAL.brass},
 cvsea:{fl:R('5c6450 84886c b0ac84 d8d0a4'),wa:R('20344c 34586c 54848c 8cbcb4'),top:R('101c30 1c3048 2c4860'),st:'cave',f:'dirt',dark:.32,acc:PAL.teal},
 cvhay:{fl:R('7c5426 a87834 d09c48 f0c86c'),wa:R('4c2c20 74452c a06c40 cc9c60'),top:R('28181a 402824 583c30'),st:'house',f:'wood',dark:.12,acc:PAL.red}});
Object.assign(DEEP,{
 cvwood:{w:['root','vine','fung','knot'],f:['toads','browncap','fern','mossc','leaves','twig','rootF','acorns','glowcap'],n:.13},
 cvmead:{w:['root','root','seam'],f:['pebs','stones','clover','mossc','browncap','twig','bones'],n:.11},
 cvfire:{w:['seam','danger'],f:['ember','cinder','obsid','coalF','pebs','crack'],n:.12},
 cvice:{w:['ici','ledge','iced'],f:['driftS','icech','snowb','frostF','pebs'],n:.11},
 cvsand:{w:['niche','glyph'],f:['sandF','sandF','bones','scarab','crock','pebs'],n:.11},
 cvsea:{w:['kelp','barn','shellw'],f:['shells','star','weed','crabh','puddle','rope','kelp'],n:.12},
 cvhay:{w:['pegs','buntw'],f:['straw','straw','twig'],n:.1}});
for(const[k,b]of[['cvwood','root'],['cvmead','cave'],['cvfire','mine'],['cvice','ice'],['cvsand','cave'],['cvsea','cave'],['cvhay','loft']])TOPS[k]=TOPS[b];
for(const[k,l]of Object.entries({cvwood:['fox','wind','moss'],cvmead:['jump','duel','bell','hook','mirror','post','rush'],cvfire:['fire','vent'],cvice:['frost','slide'],cvsand:['sand'],cvsea:['toad','gull'],cvhay:['hay']}))for(const n of l)MAPS['gr_'+n].theme=k;
const CVG={cvhay:'autumn',cvfire:'volcano',cvsand:'desert',cvwood:'forest',cvsea:'coast',cave:'grave',tomb:'desert',crypt:'grave'};
Object.assign(AMBD,{cvwood:[['drip',3],['leaf',2],['owl',1]],cvmead:[['drip',4],['creak',1]],cvfire:[['crackA',5],['rumble',2]],cvice:[['chimeA',3],['drip',2]],cvsand:[['gustA',3],['crackA',1]],cvsea:[['wave',4],['drip',3]],cvhay:[['creak',2],['gustA',1]],tent:[['gustA',2],['creak',2]]});
