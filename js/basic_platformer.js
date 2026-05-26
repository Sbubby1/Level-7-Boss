//Declare my variables

var canvas;
var context;
var timer;
var interval;
var player;
var gun;
var bullet;
var dashCheck = false;
var mouse = {x:0,y:0, down:false};



	canvas = document.getElementById("canvas");
	context = canvas.getContext("2d");	
	canvas.addEventListener("mousemove", track);
	canvas.addEventListener("mousedown", (e)=>{mouse.down = true});
	canvas.addEventListener("mouseup", (e)=>{mouse.down = false});
	player = new GameObject({x:500, y:canvas.height/2-100});
	gun = new GameObject({x:500, y:canvas.height/2-100});
	bullet = new GameObject({x:gun.x, y:gun.y, width:10, height:10, color:"orange", vx:20});
	platform0 = new GameObject();
		platform0.width = canvas.width + 500;
		platform0.x = 500;
		platform0.y = 750;
		player.vx = 5;
		player.vy = 5;
		platform0.color = "#66ff33";
		
	

		
	
		
	
	
	var fX = .85;
	var fY = .97;
	var chargeDash = 0
	var maxCharge = 15;
	var maxDash = 25;
	var gravity = 1;
	var notDashing = false;

	var radians;

	interval = 1000/60;
	timer = setInterval(animate, interval);

function animate()
{

	context.clearRect(0,0,canvas.width, canvas.height);	

	

	if(w && player.canJump && player.vy ==0)
	{
		player.canJump = false;
		player.vy += player.jumpHeight;
		if(a)
		{
			player.vx -= player.ax * player.force
			gun.facing = -1;
			bullet.facing = -1
		
		}
		if(d)
		{
			player.vx += player.ax * player.force
			gun.facing = 1;
			bullet.facing = 1;
		}
	}

	if(a && player.canJump && !notDashing)
	{
		player.vx += -player.ax * player.force;
	}
	if(d && player.canJump && !notDashing)
	{
		player.vx += player.ax * player.force;
	}
	if(shift && chargeDash < maxCharge)
	{
		chargeDash++;
	}


	if(mouse.down)
	{
		// sounds.play(`shoot`,0);
		const audio = new Audio('shoot.mp3');
		audio.play();
		bullet.x = gun.x //+ Math.cos(radians)*gun.width/2;
		bullet.y = gun.y //+ Math.sin(radians)*gun.width/2;

		//bullet.angle = gun.angle;
		
		bullet.drawRectangle();

		setTimeout(moveBullet, .6)

		

		mouse.down = false;
		
	}
	
	if(ctrl && !notDashing)
	{
		console.log("dash");
		if(player.vx > 0){
			player.vx = 0;
			player.vx += 150;
			

			
		}
		else if(player.vx < 0){
			player.vx = 0;
			player.vx += -150;
			

		
		}

		// player.vx += 30;
		fX = 0.9;
		setTimeout(stopDash, 300);
		
		notDashing = true;
	}
	
		
	
	// else if(!ctrl && fX == 1.0)
	// {
	// 	player.vx = 0;
	// 	fX = .85;
	// }

	player.vx *= fX;
	player.vy *= fY;
	
	player.vy += gravity;
	
	
	if(!player.canJump)
	{
		player.vx *= 0.95;
	}
	
	player.x += Math.round(player.vx);
	player.y += Math.round(player.vy);

	if(gun.facing == 1)
	{
		gun.x = player.x + 40;
		
	// 	 gun.x += gun.vx * 2;
	//  gun.y += gun.vy * 2;
	
	var dx = mouse.x - gun.x;
	var dy = mouse.y - gun.y;
	
	
	radians = Math.atan2(dy, dx);
	
	

	gun.angle = radians * 180/Math.PI;

	}
	else{
		gun.x = player.x - 40;

	// 	 gun.x += gun.vx / 2;
	//  gun.y += gun.vy / 2;

	var dx = mouse.x - gun.x;
	var dy = mouse.y - gun.y;
	
	
	radians = Math.atan2(dy, -dx);
	
	
	gun.angle = -radians * 180/Math.PI;

	}
	// gun.x = player.x + 40;
	gun.y = player.y - 4;
	
	if(bullet.facing == 1)
	{
		
	// 	 gun.x += gun.vx * 2;
	//  gun.y += gun.vy * 2;
	
	var dx = mouse.x - gun.x;
	var dy = mouse.y - gun.y;
	
	
	radians = Math.atan2(dy, dx);
	
	

	bullet.angle = radians * 180/Math.PI;

	}
	else{
	var dx = mouse.x - gun.x;
	var dy = mouse.y - gun.y;
	
	
	radians = Math.atan2(dy, -dx);
	
	
	bullet.angle = -radians * 180/Math.PI;

	}

	while(platform0.hitTestPoint(player.bottom()) && player.vy >=0)
	{
		player.y--;
		player.vy = 0;
		// player.vx = 0;
		player.canJump = true;
	}
	while(platform0.hitTestPoint(player.left()) && player.vx <=0)
	{
		player.x++;
		player.vx = 0;
	}
	while(platform0.hitTestPoint(player.right()) && player.vx >=0)
	{
		player.x--;
		player.vx = 0;
	}
	while(platform0.hitTestPoint(player.top()) && player.vy <=0)
	{
		player.y++;
		player.vy = 0;
	}

	// Portal wrapping - square exits one side and comes in the other
	if(player.x - player.width/2 > canvas.width)
	{
		player.x = -player.width/2;
	}
	if(player.x + player.width/2 < 0)
	{
		player.x = canvas.width + player.width/2;
	}

	
	

	
	



	

	
	
	
	
	

	platform0.drawRect();

	player.drawRect();
	
	
	gun.drawTriangle();
	//Show hit points
	player.drawDebug();
	

	
}

function stopDash(){
	player.vx = 0;
	fX = .85;
	notDashing = false;
}

function track(e)
{
	var rect = canvas.getBoundingClientRect();
	mouse.x = e.clientX - rect.left;
	mouse.y = e.clientY - rect.top;
	console.log(mouse.x, mouse.y);
}
function moveBullet (){
	bullet.x = 80000000
	bullet.y = 80000000
}