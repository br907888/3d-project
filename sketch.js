
let world;
//let gImage = world.loadImage("images/stars.jpg")

function setup() {
	
	noCanvas();
	world = new World('VRScene');
	world.setBackground(0, 0, 0);
  world.setUserPosition(0,3,2)
 


	// sphere primitive
	var sbase = new Sphere({
						x:0, y:4, z:-5,
						radius: 1.5,
						red:237, green:213, blue:28
					});
	world.add(sbase);

    var leg = new Cone({
    x: 0, y:5.7, z:-5,
						height:1.5,
						radiusBottom: 1, radiusTop: 0.25,
						red:237, green:213, blue:28
    });
  world.add(leg);
   var leg2 = new Cone({
    x: -1.3, y:5, z:-5,
                        rotationZ: 60,
						height:1.5,
						radiusBottom: 1, radiusTop: 0.25,
						red:237, green:213, blue:28
    });
  world.add(leg2);
  var leg3 = new Cone({
    x: 1.3, y:5, z:-5,
                        rotationZ: 300,
						height:1.5,
						radiusBottom: 1, radiusTop: 0.25,
						red:237, green:213, blue:28
    });
  world.add(leg3);
  var leg4 = new Cone({
    x: .9, y:3, z:-5,
                        rotationZ: 220,
						height:2,
						radiusBottom: 1.3, radiusTop: 0.25,
						red:237, green:213, blue:28
    });
  world.add(leg4);
  var leg5 = new Cone({
    x: -.9, y:3, z:-5,
                        rotationZ: 140,
						height:2,
						radiusBottom: 1.3, radiusTop: 0.25,
                        red:237, green:213, blue:28
    });
  world.add(leg5);
  	var eye = new Sphere({
						x:-.7, y:4, z:-3.9,
						radius: .4,
						red:0, green:0, blue:0
					});
	world.add(eye);
  var eye2 = new Sphere({
						x:.7, y:4, z:-3.9,
						radius: .4,
						red:0, green:0, blue:0
					});
	world.add(eye2);
  var sparkle = new Sphere({
						x:-.7, y:4.2, z:-3.5,
						radius: .1,
						red:255, green:255, blue:255
					});
	world.add(sparkle);
  var sparkle2 = new Sphere({
						x:.7, y:4.2, z:-3.5,
						radius: .1,
						red:255, green:255, blue:255
					});
	world.add(sparkle2);
  var mouth = new Sphere({
						x:0, y:3.5, z:-3.6,
						radius: .2,
						red:0, green:0, blue:0
					});
	world.add(mouth);
  
  
  
	// text primitive
	// you can select a font from one on this list:  
	// note that you can increase the text size using the 'scale' property, which is discussed in a later example
	var text = new Text({
		text: 'Shoot for the moon! \nEven if you miss, you will land among the stars!\n\n-Norman Vincent Peale',
		red: 255, green: 255, blue: 255,
		side: 'double',
		x: 0, y: 1.8, z: -2,
		scaleX: 5, scaleY: 5, scaleZ: 5
	});
world.add(text);
	// create a plane to serve as our "ground"
	var g = new Plane({x:0, y:-500, z:0, width:100, height:100,  rotationX:-90, asset:"gTexture",});

	// add the plane to our world
	world.add(g);
}

function draw() {

}