// Tideline's word list: common English words of three to six letters, written
// for this game. It is checked whole: the game only takes a trace that spells
// one of these, so a word a player knows but this list misses is not playable.

const LIST = `
ace act add age aid aim air ale all and ant ape apt arc are arm art ash ask ate awe axe
bad bag ban bar bat bay bed bee beg bet bid big bin bit boa bog bow box boy bud bug bun bus but buy
cab cad can cap car cat cob cod cog con cop cot cow cry cub cue cup cut
dab dad dam day den dew did die dig dim din dip doe dog dot dry dub due dug duo dye
ear eat eel egg ego elf elk elm end eon era eve eye
fab fad fan far fat fed fee few fig fin fir fit fix flu fly fog for fox fry fun fur
gag gap gas gel gem get gig gin god got gum gun gut guy gym
had hag ham hat hay hem hen her hid him hip his hit hoe hog hop hot how hub hue hug hum hut
ice icy ill imp ink inn ion ire its ivy
jab jam jar jaw jet jig job jog jot joy jug jut
keg key kid kin kit
lab lad lag lap law lay led leg let lid lie lip lit log lot low
mad man map mar mat men met mid mix mob mod mop mow mud mug
nab nag nap net new nib nil nip nod nor not now nut
oak oar oat odd ode off oil old one opt orb ore our out owe owl own
pad pal pan par pat paw pay pea peg pen pep per pet pew pie pig pin pit pod pop pot pro pry pub pug pun pup put
rag ram ran rap rat raw ray red rib rid rig rim rip rob rod rot row rub rug rum run rut
sad sag sap sat saw say sea see set sew she shy sin sip sir sit six ski sky sly sob sod son sow soy spa spy sum sun
tab tag tan tap tar tax tea ten the tie tin tip toe ton too top tow toy try tub tug two
urn use van vat vet via vie vow
wag war was wax way web wed wet who why wig win wit woe wok won woo wow
yak yam yap yes yet yew you
zap zip zoo

able acid aged also alto area army atom aunt auto away axis
baby back bake bald ball band bank bare bark barn base bath bead beak beam bean bear beat beef been beer bell belt bend bent best bike bill bird bite blue boat body boil bold bolt bond bone book boot born boss both bowl brew brow bulk bull burn bury bush bust busy
cafe cage cake calm came camp cane cape card care cart case cash cast cave cell cent chat chef chew chin chip chop city clam clan clap claw clay clip club clue coal coat code coil coin cold colt comb come cook cool cope copy cord core cork corn cost cozy crab crew crib crop crow cube cuff cure curl cute
dare dark dart dash date dawn days dead deal dean dear debt deck deep deer dell demo dent deny desk dial dice diet dime dine dire dirt disc dish dive dock does done doom door dose dove down drag draw drew drip drop drum dual duck duke dull dumb dump dune dusk dust duty
each earl earn ease east easy edge edit else even ever evil exit
face fact fade fail fair fake fall fame farm fast fate fear feat feed feel fell felt fern file fill film find fine fire firm fish fist five flag flat flea fled flee flew flex flip flow foam foil fold folk fond font food fool foot ford fork form fort foul four free frog from fuel full fund fury fuse
gain gala game gang gate gave gaze gear germ gift girl give glad glee glow glue goal goat gold golf gone good gown grab gram gray grew grid grim grin grip grow gulf gull gush
hail hair half hall halt hand hang hard hare harm harp haul have hawk haze head heal heap hear heat heel held helm help herb herd here hero hide high hill hint hire hive hold hole holy home hone hood hoof hook hope horn hose host hour huge hull hunt hurt hush husk hymn
icon idea idle idol inch into iron isle item
jade jail jazz jeep jest join joke jump june jury just
keen keep kelp kept kick kind king kiss kite knee knew knit knob knot know
lace lack lady laid lake lamb lame lamp land lane last late lava lawn lazy lead leaf lean leap left lend lens lent less life lift like lily limb lime line link lion list live load loaf loan lock loft logo lone long look loop lord lose loss lost loud love luck lung lure lush
made mail main make male mall malt many mare mark mask mass mast mate math meal mean meat meet melt memo mend menu mere mesh mess mild mile milk mill mind mine mint mist mode mole monk mood moon moor more moss most moth move much mule muse must mute myth
nail name nape navy near neat neck need nest news next nice nine node none noon norm nose note noun nova numb
oath obey oboe odds okay olive once only onto open oral oval oven over
pace pack page paid pail pain pair palm park part pass past path pave pear peat peek peel peer pelt perk pest pick pier pile pill pine pink pint pipe plan play plea plot plum plus poem poet pole poll pond pony pool poor pope pork port pose post pour pray prep prey prod prop pull pulp pump punk push
quit quiz
race rack raft rage raid rail rain rake ramp rank rare rash rate rave read real reap rear reed reef reel rein rest rice rich ride rife ring rise risk road roam roar robe rock rode role roll roof room root rope rose rosy rude rule rune rush rust
safe sage sail sale salt same sand sane sang sank save scar seal seam seat seed seek seem seen self sell send sent shed shin ship shoe shop shot show shut sick side sift sigh sign silk sing sink site size skin skip slab slam slap slim slip slot slow slug snap snow soak soap soar sock soda sofa soft soil sold sole solo some song soon sore sort soul soup sour span spar spin spot spun star stay stem step stew stir stop stub suit sung sunk sure surf swim
tack tail take tale talk tall tame tank tape task team tear tell tend tent term test text than that thaw them then thin this tide tidy tile till tilt time tiny tire toad toll tomb tone tool torn toss tour town trap tray tree trim trio trip true tube tune turn twin type
ugly unit upon used user
vain vale vary vase vast veil vein vent verb very vest veto view vine void volt vote
wade wage wait wake walk wall wand want ward warm warn wash wave wavy weak wear weed week weep well west what when whip wide wife wild will wind wine wing wink wipe wire wise wish wisp with wolf wood wool word wore work worm worn wrap wren
yard yarn yawn year your
zeal zero zest zinc zone zoom

about above actor adapt admit adult after again agent agree ahead alarm album alert alien align alike alive allow alone along alter amber amend among ample angel anger angle angry ankle apart apple apply apron arena argue arise armor aroma array arrow aside asset atlas attic audio audit avoid awake award aware
badge baker bases basic basil basin basis batch beach beard beast began begin being belly below bench berry birth black blade blame bland blank blast blaze bleak blend bless blind block bloom blown blues bluff blunt blush board boast bonus boost booth bound brain brand brave bread break breed brick bride brief bring brisk broad broke brook brown brush build built bunch burst
cabin cable cache canal candy canoe cargo carry carve catch cause cedar chain chair chalk charm chart chase cheap check cheek cheer chess chest chief child chill choir chose chunk cider cigar civic claim clamp clash clasp class clean clear clerk click cliff climb cling cloak clock close cloth cloud clown coach coast cocoa colon color comet comic coral couch could count court cover crack craft crane crash crate crawl craze cream creek creep crest crime crisp cross crowd crown crude cruel crush crust curve cycle
daily dairy dance dealt death debut decay decor delay delta dense depth derby devil diary digit dimly diner dirty disco ditch diver dizzy dodge doing donor doubt dough dozen draft drain drama drank drawn dread dream dress dried drift drill drink drive drone drove drown drunk dryer dwell
eager eagle early earth easel eaten ebony edged eight elbow elder elect elite empty ended enemy enjoy enter entry equal equip erase error essay event every exact exile exist extra
fable faced fairy faith false fancy fatal fault favor feast fence ferry fetch fever fiber field fiery fifth fifty fight final finch first flame flash fleet flesh flint float flock flood floor flour flown fluid flush flute focal focus force forge forth forty forum found frame fraud fresh fried frost frown froze fruit fully funny furry
gauge genre ghost giant giddy given giver glass glaze gleam globe gloom glory glove going goods grace grade grain grand grant grape graph grasp grass grave gravy great greed green greet grief grill grind groan groom gross group grove growl grown guard guess guest guide guild guilt
habit hairy handy happy harsh haste hasty hatch haunt haven havoc heard heart heavy hedge hello hence herbs hobby hoist holly honey honor horse hotel hound house hover human humid humor hurry
ideal image imply index inner input irony issue ivory
jelly jewel joint jolly joust judge juice juicy jumbo
knack kneel knife knock known
label labor laden lance large laser later laugh layer learn lease least leave ledge legal lemon level lever light limit linen liner links liver lobby local lodge logic loose loser lower loyal lucky lunar lunch lying lyric
magic magnet maize major maker mango manor maple march marsh match maybe mayor meant medal media melon mercy merge merit merry metal meter midst might mimic miner minor minus mixed model moist money month moral motor mound mount mourn mouse mouth movie mower mural music
naive needy nerve never newly night noble noise noisy north notch noted novel nurse nylon
oasis occur ocean offer often onion onset opera orbit order organ other otter ought ounce outer owner oxide ozone
paced paint panel panic paper party pasta paste patch patio pause peace peach pearl pedal penny perch peril petal phase phone photo piano piece pilot pinch pitch pivot pixel pizza place plain plane plant plate plaza plead pluck plumb plume plump plush poach point polar pouch pound power press price pride prime print prior prism prize probe prone proof proud prove prune pulse punch pupil puppy purse
quake queen query quest queue quick quiet quill quilt quirk quota quote
radar radio raise rally ranch range rapid ratio raven razor reach react ready realm rebel refer reign relax relay renew repay reply reset resin retro rhyme rider ridge rifle right rigid ripen risen risky rival river roast robin robot rocky rogue roman rooms roost roots rotor rough round route royal rugby ruler rumor rural rusty
saber salty sandy sauce scale scalp scarf scene scent scope score scorn scout scrap screw scrub seize sense serum serve seven shade shady shaft shake shall shame shape share shark sharp shave sheep sheer sheet shelf shell shift shine shiny shirt shock shone shoot shore short shout shove shown shrub shrug sight silly since siren sixth sixty sketch skill skirt slate slave sleek sleep sleet slice slide slope sloth small smart smash smell smile smoke snack snake sneak solar solid solve sonic sorry sound south space spare spark speak spear speed spell spend spent spice spicy spike spill spine spite split spoil spoke spoon sport spray squad stack staff stage stain stair stake stale stalk stall stamp stand stare stark start state steam steel steep steer stern stick stiff still sting stock stole stomp stone stood stool stoop store storm story stout stove strap straw stray strip stuck study stuff stump style sugar suite sunny super surge sweat sweep sweet swell swift swing sword
table taken tally tango taste teach tease teeth tempo tempt tense tenth thank theft their theme there these thick thief thigh thing think third thorn those three threw throat throne throw thumb tidal tiger tight timer tired title toast today token tonic tooth topic torch total touch tough towel tower toxic trace track trade trail train trait trash treat trend trial tribe trick tried troop trout truce truck truly trunk trust truth tulip tumor tuner twice twist
uncle under union unite unity until upper upset urban usage usual utter
vague valid value valve vapor vault venue verse video vigor villa vinyl viral virus visit vivid vocal voice voter
wagon waist waste watch water weary weeks weigh weird whale wheat wheel where which while whisk white whole whose widen widow width winds windy witch woman women world worry worse worst worth would wound woven wrist write wrong wrote
yacht yield young youth
zebra
shells waves tides shores stones words ships stars moons reefs gulls
moo coo boo goo
`;

export const WORDS = new Set(LIST.trim().split(/\s+/).map((w) => w.toLowerCase()));

export const WORD_COUNT = WORDS.size;

export function isWord(text) {
  return WORDS.has(text.toLowerCase());
}
