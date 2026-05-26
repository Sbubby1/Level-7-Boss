var w = false;
var a = false;
var s = false;
var d = false;
var shift = false;	
var ctrl = false;
var momentumLock = 60;

document.addEventListener("keydown", press);
document.addEventListener("keyup", release);

function press(e)
{
	//---This logs key codes into the browser's console.
	console.log(e.keyCode);
	
	if(e.keyCode == 87)
	{
		w = true;
	}
	if(e.keyCode == 65)
	{
		a = true;
		gun.facing = -1;
		
	}
	if(e.keyCode == 83)
	{
		s = true;
	}
	if(e.keyCode == 68)
	{
		d = true;
		gun.facing = 1;
		
	}
	if(e.keyCode == 16)
	{
		shift = true;
	}
	if(e.keyCode == 17)
	{
		ctrl = true;
	}
}

function release(e)
{
	//---This logs key codes into the browser's console.
	//console.log(e.keyCode);
	
	if(e.keyCode == 87)
	{
		w = false;
	}
	if(e.keyCode == 65)
	{
		a = false;
	}
	if(e.keyCode == 83)
	{
		s = false;
	}
	if(e.keyCode == 68)
	{
		d = false;
	}
	if(e.keyCode == 16)
	{
		shift = false;
		onShiftRelease();
	}
	if(e.keyCode == 17)
	{
		ctrl = false;
	}
}

function onShiftRelease()
{

	if(d)
	{
	
		player.vx += chargeDash * 1.5;
		player.vy -= chargeDash * 2.5; 
	}
	if(a)
	{
		player.vx -= chargeDash * 1.5;
		player.vy -= chargeDash * 2.5; 
	}
	chargeDash = 0; 
}
