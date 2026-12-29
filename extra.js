/* Icons, colours, special cases and surgeons, in the same order as data.js. */
const X={
cond:{dry:'dry',myopia:'myopia',hyperopia:'hyperopia',astig:'astig',cataract:'cataract',dr:'dr',glaucoma:'glaucoma',amd:'amd',kc:'kc',rd:'rd'},
care:['sun','carrot','laptop','glasses','cal'],
basics:['eye','sparkle','palette','bars'],
clinical:['scope','camera','target','map','bolt','chart'],
tech:['bot','galaxy','dna','syringe','chip','graph','phone'],
ex:{2020:'eye',palming:'hand',tracking:'inf',nearfar:'swap',rolling:'rot',blinking:'lid'},
surg:['bolt','sun','smile','gem','cataract','glaucoma','rd','recycle'],
/* Well-described phenomena, written generally. Each opens a PubMed search. */
rare:{
dry:[['Laser eye surgery can leave a small number of people with dry eye that lasts well over a year','LASIK chronic dry eye'],['Long gaming sessions can cut blinking so far that the surface of the eye dries out','video gaming blink rate dry eye']],
myopia:[['A study of 19-year-old men in Seoul found that more than 96% were short-sighted','myopia prevalence 19-year-old males Seoul'],['Myopia in young children rose faster than usual during pandemic lockdowns','myopia progression children COVID-19 home confinement'],['New short-sightedness in later life can be an early sign of cataract','nuclear cataract myopic shift']],
hyperopia:[['One very long-sighted eye can go unnoticed in a child and lead to a lazy eye','anisometropic amblyopia hyperopia'],['Young eyes can hide strong hyperopia for years by focusing hard','latent hyperopia'],['Medicines that relax the focusing muscle, including some antidepressants, can unmask it','drug induced accommodation paralysis']],
astig:[['A large eyelid cyst can press on the cornea and cause astigmatism that goes when the cyst does','chalazion induced astigmatism'],['A fleshy growth on the eye, called a pterygium, can pull the cornea out of shape','pterygium astigmatism']],
cataract:[['A strong electric shock can cause cataracts weeks or even years later','electric shock cataract'],["Glassblower's cataract came from years of infrared heat, and is rare with modern protection",'glassblower infrared cataract'],['A single hard blow, such as a cricket ball, can cause a cataract in a young person','traumatic cataract sports ball']],
dr:[['Retinopathy can speed up during pregnancy, so extra eye checks are advised','diabetic retinopathy pregnancy progression'],['Bringing very high blood sugar down quickly can briefly make retinopathy worse','early worsening diabetic retinopathy'],['It is sometimes already present on the day type 2 diabetes is diagnosed','retinopathy at diagnosis type 2 diabetes']],
glaucoma:[['In eyes with narrow drainage angles, a dark room can set off a sudden pressure attack','acute angle closure dim light mydriasis'],['Headstands sharply raise eye pressure while they are held','headstand intraocular pressure yoga'],['Steroid cream used around the eyes for a long time can raise eye pressure','topical steroid cream eyelid glaucoma']],
amd:[['Stargardt disease causes similar central vision loss in children and young adults','Stargardt disease'],['Looking at a solar eclipse without protection can burn the macula','solar eclipse retinopathy'],['Fluid under the retina, linked to stress and steroids, can look like macular degeneration','central serous chorioretinopathy stress']],
kc:[['Hydrops is sudden corneal swelling that can cloud an eye with keratoconus overnight','acute corneal hydrops keratoconus'],['The eye that is rubbed more is often the worse one','asymmetric keratoconus eye rubbing'],['Corneal mapping before LASIK can reveal keratoconus nobody knew was there','subclinical keratoconus refractive surgery screening']],
rd:[['Blows to the eye in boxing and ball sports are a known cause','sports retinal detachment boxing'],['Firework injuries can detach the retina, sometimes in both eyes','firework ocular trauma retinal detachment'],['In a highly short-sighted eye it can happen young, with no injury at all','high myopia young retinal detachment']]}
};
