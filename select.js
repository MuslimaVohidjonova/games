let car1="🚗"; let car2="🚙";
function chooseCar(player,car){if(player===1)car1=car;if(player===2)car2=car;}
function startGame(){localStorage.setItem("car1",car1);localStorage.setItem("car2",car2);location.href="game.html";}
