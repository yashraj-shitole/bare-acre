/* READY-MADE PLANS: buildings a player can put on the drawing board in one click.
   Everything is in metres. [0,0] is the back left corner, the first number goes right and the second comes towards you.
   size       how much land the plan needs. Even numbers only
   rooms      {at, size, floor, wall, roof} with ids from structure.js. Leave out wall or roof for an open yard. colours:[floor, wall, roof] are places in the Paint list, from 0
   openings   ['door', x, y, side]   x and y are the corner of the 2 metre square it belongs to, side is front, back, left or right
   things     ['rack', x, y, turn]   x and y are its back left corner. turn: 0 faces the front, 1 right, 2 back, 3 left
   trays      ['p', x, y, x2, y2]    a straight run of trays or pipes, from square to square
   levels     a list of {rooms, openings, things, trays} instead, one for each storey, for buildings with more than one
   "node tools/plantest.js" builds every plan on empty land and tells you what does not fit. */
const ReadyPlans={
shed:{
  name:'Starter shed', text:'One closed room with a door, light, power and network. All a first computer needs.', size:[8,6],
  rooms:[{at:[0,0], size:[8,6], floor:'slab', wall:'timber', roof:'pitch', colours:[1,0,4]}],
  openings:[['door',2,4,'front'], ['window',4,4,'front'], ['window',6,2,'right']],
  things:[['board',0,0], ['router',1,0], ['meter',2,0], ['pc',3,0], ['light',4,3]]},

workshop:{
  name:'Workshop and office', text:'A brick workshop with room for six computers, and a small office beside it.', size:[16,8],
  rooms:[
    {at:[0,0], size:[10,8], floor:'slab', wall:'brick', roof:'sheet', colours:[1,4,2]},
    {at:[10,0], size:[6,8], floor:'wood', wall:'brick', roof:'sheet', colours:[11,4,2]}],
  openings:[['roller',2,6,'front'], ['door',6,6,'front'], ['door',8,4,'right'], ['window',10,6,'front'], ['window',12,6,'front'], ['window',14,2,'right']],
  things:[['board',0,0], ['board',9,0], ['meter',8,0], ['router',1,0], ['router',0,7], ['pc',2,0], ['pc',4,0], ['pc',6,0], ['pc',2,3], ['pc',4,3], ['pc',6,3], ['ac',0,4,1], ['light',3,5], ['light',7,5],
    ['desk',11,0], ['desk',13,0], ['coffee',14,6,2], ['plant',10,7], ['light',13,4]]},

office:{
  name:'Office and lounge', text:'Desks, a meeting table and a place to rest. People work better here.', size:[16,10],
  rooms:[
    {at:[0,0], size:[10,10], floor:'wood', wall:'glass', roof:'sheet', colours:[11,0,0]},
    {at:[10,0], size:[6,10], floor:'wood', wall:'timber', roof:'sheet', colours:[11,8,0]}],
  openings:[['door',4,8,'front'], ['door',8,4,'right'], ['window',14,2,'right'], ['window',14,6,'right']],
  things:[['desk',1,1], ['desk',4,1], ['desk',7,1], ['desk',1,5], ['desk',7,5], ['light',3,3], ['light',7,3], ['plant',0,9], ['plant',9,9],
    ['sofa',11,0], ['sofa',14,0], ['coffee',11,8,2], ['meet',12,4], ['light',13,3]]},

serverroom:{
  name:'Server room', text:'Two rows of racks on a raised floor, with network and cool air. Put a transformer outside for its power.', size:[16,12],
  rooms:[{at:[0,0], size:[16,12], floor:'raised', wall:'concrete', roof:'sheet', colours:[1,1,2]}],
  openings:[['door',2,10,'front'], ['roller',10,10,'front']],
  things:[['cab',1,2], ...repeat(8,i=>['rack',3+i,2]), ['swit',12,2], ['cab',1,7], ...repeat(8,i=>['rack',3+i,7]), ['swit',12,7],
    ['ac',15,1,3], ['ac',15,4,3], ['ac',15,7,3], ['fire',0,10,1], ['light',4,5], ['light',10,5]],
  trays:[['p',0,2,12,2], ['p',0,6,12,6], ['d',0,2,12,2], ['d',0,6,12,6]]},

tower:{
  name:'Two-storey office block', text:'Machines below and people above, joined by a staircase.', size:[14,10],
  levels:[
    {rooms:[{at:[0,0], size:[14,10], floor:'slab', wall:'brick', colours:[1,4,2]}],
     openings:[['door',2,8,'front'], ['window',6,8,'front'], ['window',10,8,'front'], ['roller',12,4,'right']],
     things:[['stair',0,2], ['board',5,0], ['router',6,0], ['pc',7,0], ['pc',9,0], ['pc',11,0], ['meter',13,0], ['bench',7,5], ['shelf',10,5], ['light',6,3], ['light',10,3]]},
    {rooms:[{at:[0,0], size:[14,10], floor:'deck', wall:'brick', roof:'sheet', colours:[1,4,2]}],
     openings:[['window',2,8,'front'], ['window',6,8,'front'], ['window',10,8,'front'], ['window',12,2,'right'], ['window',12,6,'right'], ['window',6,0,'back']],
     things:[['desk',5,1], ['desk',8,1], ['desk',11,1], ['sofa',5,8,2], ['coffee',8,8,2], ['plant',13,9], ['light',6,4], ['light',10,4]]}]},

hall:{
  name:'Data hall with yard', text:'Four rows of dense racks, batteries and network. Its yard has space for the power and the chillers it needs.', size:[36,24],
  rooms:[
    {at:[0,0], size:[26,20], floor:'raised', wall:'concrete', roof:'sheet', colours:[1,1,3]},
    {at:[28,0], size:[8,24], floor:'pave', colours:[1,0,0]}],
  openings:[['door',4,18,'front'], ['roller',16,18,'front'], ['door',24,16,'right']],
  things:[...[3,7,11,15].flatMap(y=>[['bus',2,y], ...repeat(16,i=>['dense',4+i,y]), ['fibre',21,y]]), ...repeat(5,i=>['crah',2+i*4,0]), ['ups',24,2,3], ['ups',24,5,3], ['fire',0,18,1],
    ['light',8,5], ['light',18,5], ['light',8,13], ['light',18,13]],
  trays:[...[2,6,10,14].flatMap(y=>[['p',2,y,20,y], ['d',2,y,20,y]])]},

yard:{
  name:'Power yard', text:'A fenced yard with a transformer, two generators and light. Stands outdoors.', size:[12,10],
  rooms:[{at:[0,0], size:[12,10], floor:'gravel', wall:'fence', colours:[1,2,0]}],
  openings:[],
  things:[['trafo',2,2], ['gen',6,2], ['gen',6,5], ['post',1,8], ['post',10,8], ['cam',10,1]]}};
