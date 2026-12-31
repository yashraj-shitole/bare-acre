/* SHAPES: the words used to draw things in the other files here. You do not need to change this file.
   Sizes are in metres. x is left to right, y is up, z is front to back. A shape sits on the ground at the middle of its place unless you move it.

   box(width,height,depth, x,y,z, turn)              a plain block
   rounded(width,height,depth,corner, x,y,z)         a block with soft corners
   tube(top,bottom,height, x,y,z, lie,sides)         a round post or pipe. top and bottom are radii. lie is 'x' or 'z' to lay it down
   ring(radius,thickness, x,y,z, tip)                a hoop
   flat(width,height, x,y,z, turn)                   a thin picture, such as a screen or a sign
   profile([[z,y],...],width, x,y,z, bevel)          any outline, pushed out to a width. Good for cars and slopes
   leaves([[x,y,z,radius],...],howMany,size)         clumps of leaves
   tilted(angle,up,shape)                            tips a shape back and lifts it
   cloth(width,height, x,y,z)                        a waving flag
   ...fan(radius, x,y,z)   ...wheel(x,z,radius)      a whole fan or wheel. Write them with the three dots, beside the ['colour', ...] lines
   repeat(count, i=>shape)                           the same shape many times. Write it with three dots too
   sheet([left,right,bottom,top],thickness)          part of a wall. It is cut away around doors and windows */
const STOREY=3.2;
const drawn=name=>(...sizes)=>({shape:name,sizes});
const box=drawn('box'),rounded=drawn('rounded'),tube=drawn('tube'),ring=drawn('ring'),flat=drawn('flat'),profile=drawn('profile'),leaves=drawn('leaves'),tilted=drawn('tilted'),cloth=drawn('cloth'),sheet=drawn('sheet'),serverFace=drawn('serverFace'),patchWire=drawn('patchWire');
const repeat=(count,make)=>Array.from({length:count},(_,i)=>make(i));
const fan=(r,x,y,z)=>[
  ['black',tube(r,r,.05,x,y,z,'z',24)],
  ['steel',ring(r,.016,x,y,z+.03),ring(r*.62,.01,x,y,z+.05),ring(r*.3,.01,x,y,z+.05),box(r*2,.014,.014,x,y,z+.05),box(.014,r*2,.014,x,y-r,z+.05)],
  ['dark',tube(r*.2,r*.2,.07,x,y,z+.02,'z',12)]];
const wheel=(x,z,r=.33)=>[
  ['rubber',tube(r,r,.22,x,r,z,'x',20)],
  ['steel',tube(r*.6,r*.6,.235,x,r,z,'x',10)],
  ['dark',tube(r*.2,r*.2,.25,x,r,z,'x',8)]];
