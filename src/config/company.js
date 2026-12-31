/* COMPANY: models, ideas, research, customers and rivals.
   Change names, prices and amounts freely. New lines work for models' data, customers and rivals. A new idea or research line also needs a rule in the game. */

/* The sizes of model, small to large. needs is the compute it takes to train one, work is how long training is, earns is dollars a second, uses is the compute it needs once live */
const ModelSizes=[
{name:'Seed', needs:1, work:110, earns:8, uses:.5, dataPrice:60},
{name:'Sprout', needs:8, work:3200, earns:26, uses:3, dataPrice:900},
{name:'Sapling', needs:110, work:65000, earns:120, uses:35, dataPrice:11000},
{name:'Grove', needs:1600, work:1300000, earns:680, uses:480, dataPrice:120000},
{name:'Forest', needs:22000, work:22000000, earns:4200, uses:6500, dataPrice:1100000},
{name:'Wildwood', needs:260000, work:320000000, earns:30000, uses:70000, dataPrice:9000000}];

const Skills={write:'Writing', code:'Coding', see:'Seeing', talk:'Speaking', plan:'Planning', sci:'Science'};

const DataKinds=[
{name:'Found', quality:.7, price:0, text:'Free and messy'},
{name:'Licensed', quality:.9, price:1, text:'Paid for and clean'},
{name:'Expert-checked', quality:1.1, price:3, text:'Slow, costly and excellent'}];

const Testing=[
{name:'Skip', work:1, risk:.25},
{name:'Basic', work:1.15, risk:.08},
{name:'Full', work:1.35, risk:.005}];

/* says is what the model shows on its screen */
const Personalities={
warm:{name:'Warm', text:'Customers trust it sooner', says:['It is good to have walls. Thank you for the walls.','I like it here. Do you like it here?']},
careful:{name:'Careful', text:'Half the risk of a recall', says:['I have counted the exits. There is one. It is enough.','Everything is within limits. I checked twice.']},
curious:{name:'Curious', text:'Quality is 6% higher', says:['What is under the grass?','I read about rain today. Then it rained.']},
brisk:{name:'Brisk', text:'Uses 15% less compute once live', says:['Ready. Next.','More cards, please.']}};

/* Ideas you draw after a launch. amount is the percentage for one level, and {n} shows it */
const Rarity=['Common','Rare','Brilliant'];
const Ideas={
steady:{name:'Steady hands', rarity:'Common', amount:12, text:'All machines run {n}% faster'},
reader:{name:'Fast reader', rarity:'Common', amount:20, text:'Training goes {n}% faster'},
word:{name:'Word of mouth', rarity:'Common', amount:15, text:'Models earn {n}% more'},
haggle:{name:'Good haggler', rarity:'Common', amount:6, text:'Parts and equipment cost {n}% less'},
air:{name:'Open windows', rarity:'Common', amount:25, text:'Rooms cool {n}% better'},
volts:{name:'Low volts', rarity:'Common', amount:8, text:'Machines use {n}% less power and make less heat'},
courier:{name:'Kind courier', rarity:'Common', amount:30, text:'Crates arrive {n}% more often'},
spare:{name:'Spare room', rarity:'Common', amount:40, text:'Rented compute pays {n}% more'},
night:{name:'Night owl', rarity:'Rare', amount:35, text:'At night, machines run {n}% faster'},
sun:{name:'Sunflower', rarity:'Rare', amount:20, text:'By day, models earn {n}% more'},
twin:{name:'Twins', rarity:'Rare', amount:12, text:'Models earn {n}% more for each pair sharing a skill'},
poly:{name:'Many tongues', rarity:'Rare', amount:30, text:'Models with two or more skills earn {n}% more'},
solo:{name:'One thing well', rarity:'Rare', amount:40, text:'Models with a single skill earn {n}% more'},
garden:{name:'Green fingers', rarity:'Rare', amount:2, text:'Machines run {n}% faster for each plant or tree here, up to 10'},
glass:{name:'Open house', rarity:'Rare', amount:1, text:'Models earn {n}% more for each window or glass wall here, up to 20'},
cold:{name:'Cold feet', rarity:'Rare', amount:15, text:'Machines run {n}% faster while every room is under 22°C'},
memory:{name:'Long memory', rarity:'Rare', amount:35, text:'Interest in your models lasts {n}% longer'},
small:{name:'Close quarters', rarity:'Rare', amount:25, text:'Machines run {n}% faster while no room is over 100 m²'},
pitch:{name:'Perfect pitch', rarity:'Brilliant', amount:50, text:'Tuning is {n}% stronger'},
crowd:{name:'Full house', rarity:'Brilliant', amount:20, text:'With four live models, all of them earn {n}% more'},
domino:{name:'Domino', rarity:'Brilliant', amount:1.5, text:'Each launch in a row without a recall adds {n}% income, up to 15 launches'},
headline:{name:'Headliner', rarity:'Brilliant', amount:50, text:'Launches pay {n}% more'},
echo:{name:'Echo', rarity:'Brilliant', amount:8, text:'Each launch adds {n}% of the last launch\'s score'},
dare:{name:'Dare', rarity:'Brilliant', amount:50, text:'Untested models score {n}% higher. The risk stays yours'},
wide:{name:'Wide horizons', rarity:'Brilliant', amount:12, text:'Machines run {n}% faster for each extra site'},
mass:{name:'Critical mass', rarity:'Brilliant', amount:6, text:'Machines run {n}% faster for every 50 servers, up to 250'}};

/* Research, bought with insight. levels is how often you can buy it, needs is what comes first. {n} shows the amount for one level */
const Research={
comp:{name:'Faster chips', branch:'Hardware', levels:10, price:2, amount:10, text:'Machines run {n}% faster'},
watt:{name:'Tidy wiring', branch:'Hardware', needs:'comp', levels:5, price:3, amount:5, text:'Machines use {n}% less power'},
loom:{name:'Cable looms', branch:'Hardware', needs:'watt', levels:3, price:4, amount:3, text:'Trays help {n}% more'},
seal:{name:'Sealed cases', branch:'Hardware', needs:'comp', levels:3, price:3, amount:25, text:'Breakdowns are {n}% rarer'},
cool:{name:'Better airflow', branch:'Building', levels:5, price:2, amount:15, text:'Rooms cool {n}% better'},
sunny:{name:'Sun trackers', branch:'Building', needs:'cool', levels:4, price:3, amount:15, text:'Solar makes {n}% more'},
grid:{name:'Second feed', branch:'Building', needs:'sunny', levels:2, price:5, amount:25, text:'Power cuts are {n}% shorter'},
boots:{name:'Good boots', branch:'Building', levels:3, price:2, amount:20, text:'You walk {n}% faster'},
train:{name:'Study habits', branch:'Models', levels:10, price:2, amount:12, text:'Training goes {n}% faster'},
safe:{name:'Red team', branch:'Models', needs:'train', levels:3, price:4, amount:25, text:'Recalls are {n}% rarer'},
distil:{name:'Distilling', branch:'Models', needs:'safe', levels:4, price:4, amount:8, text:'Live models use {n}% less compute'},
slot:{name:'Room for ideas', branch:'Models', needs:'train', levels:3, price:8, text:'Hold one more idea'},
redo:{name:'Second thoughts', branch:'Models', needs:'slot', levels:2, price:6, text:'Draw new ideas once more at each launch'},
wider:{name:'Wider search', branch:'Models', needs:'redo', levels:1, price:12, text:'Choose from four ideas'},
inc:{name:'Better deals', branch:'Business', levels:10, price:2, amount:10, text:'Models earn {n}% more'},
client:{name:'Account desk', branch:'Business', needs:'inc', levels:3, price:4, text:'Room for one more customer'},
press:{name:'Press office', branch:'Business', needs:'client', levels:4, price:4, amount:5, text:'Leading a skill pays {n}% more'},
auto:{name:'Autopilot', branch:'Business', needs:'inc', levels:1, price:10, text:'Starts training again with the same plan'},
away:{name:'Night shift', branch:'Business', needs:'auto', levels:2, price:6, amount:25, text:'Earn {n}% more while you are away'}};
const Branches=['Hardware','Building','Models','Business'];

/* running this many servers makes everything 10% faster, each time */
const ServerMilestones=[5,10,25,50,100,200,400,800,1600];

/* customers: name and picture */
const Customers=[
['Hopwell Hospital','hospital'],
['Tarn Valley Schools','school'],
['Brightside Bakery','shop'],
['Marrow & Sons Farms','farm'],
['Copperline Railway','train'],
['Little Harbour Bank','bank'],
['The Evening Lantern','news'],
['Owlstone Library','book'],
['Pinwheel Toys','shop'],
['Fennick Architects','plan'],
['Greywater Rescue','boat'],
['Cobble Street Theatre','mask'],
['Highmoor Observatory','star'],
['Quill Insurance','bank'],
['Sunday Post Office','mail'],
['Bramble Vets','paw'],
['Kestrel Air','plane'],
['Old Mill Museum','book'],
['Saltbox Films','film'],
['Third Rock Weather','cloud']];

/* rivals: model is what they sell, skills is what they are best at, strength 1.1 is 10% stronger than usual */
const Rivals=[
{name:'Larkspur Labs', model:'Thimble', skills:['write','talk'], strength:1.02, text:'Charming, and everywhere at once.'},
{name:'Cold Harbour', model:'Beacon', skills:['sci','plan'], strength:1.06, text:'Careful scientists who publish little.'},
{name:'Ninefold', model:'Abacus', skills:['code','plan'], strength:1.1, text:'Fast, loud and very good at sums.'},
{name:'Paper Moon', model:'Lantern', skills:['see','talk'], strength:.96, text:'A small studio with a sharp eye.'}];
