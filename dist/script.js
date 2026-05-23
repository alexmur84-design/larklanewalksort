const roads = [

  { road: "13 - 37 Aigburth Drive", walk: 6 },
  
  { road: "2 - 8 Aigburth Drive", walk: 1 },

  { road: "Lark Lane", walk: 4 },

  { road: "Ashfield Road", walk: 19 },

  { road: "Livingston Drive", walk: 6 },

  { road: "5 - 73 Elmswood Road", walk: 15 },
  
  { road: "70 - 82 Elmswood Road", walk: 11 },
  
  { road: "Livingston Drive North", walk: 6 },

  { road: "Livingston Drive South", walk: 6 },

  { road: "Livingston Avenue", walk: 6 },

  { road: "Normanton Avenue", walk: 6 },

  { road: "Aigburth Vale", walk: 6 },

  { road: "Gorselands Court", walk: 6 },

  { road: "Marlborough Court", walk: 6 },

  { road: "Parklands", walk: 6 },

  { road: "Windermere House", walk: 6 },

  { road: "Bridgemere House", walk: 6 },

  { road: "Grasmere House", walk: 6 },

  { road: "Hazlemere House", walk: 6 },

  { road: "Coniston House", walk: 6 },

  { road: "Ullswater House", walk: 6 },

  { road: "Travellers Court", walk: 6 },
  
  { road: "Victoria Road", walk: 15 },

{ road: "Victoria Close", walk: 15 },

{ road: "Irwell Close", walk: 15 },

{ road: "Irwell House", walk: 15 },

{ road: "Greens Walk", walk: 15 },

{ road: "Aigburth House", walk: 15 },

{ road: "Fernwood Road", walk: 15 },

{ road: "Briarwood Road", walk: 15 },

{ road: "Ashlar Road", walk: 15 },

{ road: "1 - 50 North Sudley Road", walk: 15 },
  
{ road: "52 - 88 North Sudley Road", walk: 14 },
  
{ road: "91 - 152 North Sudley Road", walk: 11 },

{ road: "Birchtree Road", walk: 15 },

{ road: "Gladeville Road", walk: 15 },

{ road: "Hollywood Road", walk: 15 },

{ road: "Daventry Road", walk: 15 },

{ road: "Cyril Grove", walk: 15 },

{ road: "Ashlar Grove", walk: 15 },

{ road: "Sefton Park Court", walk: 15 },
  
  { road: "Little Parkfield", walk: 18 },

{ road: "Parkfield Road", walk: 18 },

{ road: "Alexandra Road", walk: 18 },
  
{ road: "Alexandra Green", walk: 18 },

{ road: "Alexandra House", walk: 18 },

{ road: "Marmion Road", walk: 18 },

{ road: "Mannering Road", walk: 18 },

{ road: "Waverley Road", walk: 18 },

{ road: "Bertram Road", walk: 18 },

{ road: "Manor Court", walk: 18 },
  
{ road: "St Peters Court", walk: 18 },
  
{ road: "Jardin Mews", walk: 18 },

{ road: "Parkfield Mews", walk: 18 },

{ road: "Belvedere House", walk: 18 },
  
  { road: "Dalmeny Street", walk: 10 },

  { road: "Thirlstane Street", walk: 10 },

  { road: "Fulwood Drive", walk: 10 },

  { road: "King’s Close", walk: 10 },

  { road: "Maybury Way", walk: 10 },

  { road: "Battery Close", walk: 10 },

  { road: "Larkfield Close", walk: 10 },

  { road: "Oxton Close", walk: 10 },

  { road: "St Michael’s Close", walk: 10 },

  { road: "Oxford Close", walk: 10 },

  { road: "Newmorn Court", walk: 10 },

  { road: "Village Court", walk: 10 },

  { road: "Galbraith Close", walk: 10 },

  { road: "Givenchy Court", walk: 10 },

  { road: "Fleming House", walk: 10 },

  { road: "Florey House", walk: 10 },

  { road: "Larkfield Road", walk: 10 },
  
  { road: "Victoria Court", walk: 18 },

  { road: "Larkfield Grove", walk: 10 },

  { road: "Wrenfield Grove", walk: 10 },

  { road: "Fulwood Road", walk: 10 },

  { road: "Ancaster Road", walk: 10 },

  { road: "Ashbourne Road", walk: 10 },
  
  { road: "Annesley Road", walk: 10 },
  
  { road: "13 - 87 Ullet Road", walk: 3 },
  
  { road: "90 - 129 Ullet Road", walk: 2 },

  { road: "1 - 55 Arundle Avenue", walk: 3 },
  
  { road: "56 - 111 Arundle Avenue", walk: 2 },

  { road: "Buckingham Avenue", walk: 3 },

  { road: "Sydenham Avenue", walk: 3 },

  { road: "Brompton Avenue", walk: 3 },

  { road: "Lancaster Avenue", walk: 3 },

  { road: "Cheltenham Avenue", walk: 3 },

  { road: "York Avenue", walk: 3 },

  { road: "Azania Court", walk: 3 },

  { road: "St Hilda’s Court", walk: 3 },

  { road: "Hesketh Street", walk: 4 },

  { road: "Hadassah Grove", walk: 4 },

  { road: "Pelham Grove", walk: 4 },

  { road: "Sefton Grove", walk: 4 },

  { road: "Felton Court", walk: 4 },

  { road: "Leda Grove", walk: 4 },

  { road: "Bickerton Street", walk: 4 },

  { road: "Newland Court", walk: 4 },

  { road: "Lucerne Street", walk: 4 },

  { road: "Ivanhoe Road", walk: 4 },

  { road: "Linnet Lane", walk: 4 },

  { road: "Bloomfield Green", walk: 4 },

  { road: "West Albert Road", walk: 4 },

  { road: "East Albert Road", walk: 4 },

  { road: "South Albert Road", walk: 4 },
  
  { road: "Siddeley Street", walk: 9 },

  { road: "Hargreaves Road", walk: 9 },

  { road: "Hamlet Court", walk: 9 },

  { road: "Elsmere Avenue", walk: 9 },

  { road: "Langham Avenue", walk: 9 },

  { road: "Brentwood Avenue", walk: 9 },

  { road: "Wendover Avenue", walk: 9 },

  { road: "Roxburgh Avenue", walk: 9 },

  { road: "Eastfield Drive", walk: 9 },

  { road: "Ampthill Road", walk: 9 },

  { road: "Fulwood Park", walk: 9 },

  { road: "Brooklands", walk: 9 },

  { road: "Riverside View", walk: 9 },

  { road: "Fulwood Close", walk: 9 },
  
  { road: "Croxteth Drive", walk: 1 },

  { road: "Mossley Hill Drive", walk: 1 },

  { road: "Brompton House", walk: 1 },

  { road: "Sydenham House", walk: 1 },

  { road: "Buckingham House", walk: 1 },

  { road: "York House", walk: 1 },

  { road: "Rutland House", walk: 1 },

  { road: "Ullet Walk", walk: 1 },

  { road: "Sherry Court", walk: 1 },

  { road: "Ibbotsons Lane", walk: 1 },

  { road: "Mere Bank", walk: 1 },

  { road: "Greenbank Drive", walk: 2 },

  { road: "Shalom Court", walk: 2 },

  { road: "Rex Cohen Court", walk: 2 },

  { road: "Parkview Court", walk: 2 },

  { road: "Lathbury Lane", walk: 2 },

  { road: "Walter Belin Court", walk: 2 },

  { road: "Halkyn Avenue", walk: 2 },

  { road: "Hawarden Avenue", walk: 2 },

  { road: "Gresford Avenue", walk: 2 },

  { road: "Rossett Avenue", walk: 2 },

  { road: "Cumberland Avenue", walk: 2 },

  { road: "Rutland Avenue", walk: 2 },

  { road: "Bethel Grove", walk: 2 },
  
  { road: "1 - 71 Woodlands Road", walk: 14 },
  
  { road: "85 - 111 Woodlands Road", walk: 15 },

  { road: "Rimmington Road", walk: 14 },

  { road: "Lugard Road", walk: 14 },

  { road: "Wingate Road", walk: 14 },

  { road: "Lyttleton Road", walk: 14 },

  { road: "Rundle Road", walk: 14 },

  { road: "Chermside Road", walk: 14 },

  { road: "Cromer Road", walk: 14 },

  { road: "Milner Road", walk: 14 },

  { road: "Brabant Road", walk: 14 },

  { road: "Dundonald Road", walk: 14 },

  { road: "Donald’s Way", walk: 14 },
  
  { road: "Bishops Court", walk: 19 },

  { road: "Jericho Lane", walk: 19 },

  { road: "Jericho Farm Close", walk: 19 },

  { road: "Silver Leigh", walk: 19 },

  { road: "Acer Leigh", walk: 19 },

  { road: "Jericho Close", walk: 19 },

  { road: "Jericho Court", walk: 19 },

  { road: "Kildonan Road", walk: 19 },

  { road: "Bundoran Road", walk: 19 },

  { road: "Bessbrook Road", walk: 19 },

  { road: "Lisburn Road", walk: 19 },

  { road: "Lucan Road", walk: 19 },
  
  { road: "Otterspool Drive", walk: 19 },

  { road: "Elmar Road", walk: 19 },

  { road: "Rowen Court", walk: 19 },

  { road: "Lattrig Road", walk: 19 },

  { road: "Promenade Gardens", walk: 17 },

  { road: "Thorntree Close", walk: 17 },

  { road: "Cottonwood", walk: 17 },

  { road: "Thistledown Close", walk: 17 },

  { road: "Orchid Grove", walk: 17 },

  { road: "The Bulrushes", walk: 17 },

  { road: "Westward View", walk: 17 },

  { road: "Eastwood", walk: 17 },

  { road: "Jasmine Mews", walk: 17 },

  { road: "Floral Wood", walk: 17 },

  { road: "Gardenia Grove", walk: 17 },

  { road: "Camellia Court", walk: 17 },

  { road: "Beech Avenue", walk: 17 },

  { road: "Priory Close", walk: 17 },

  { road: "Moel Famau View", walk: 17 },

  { road: "Bempton Road", walk: 17 },

  { road: "Carleen Close", walk: 17 },

  { road: "Penhale Close", walk: 17 },

  { road: "Rosewarne Close", walk: 17 },

  { road: "Kerris Close", walk: 17 },

  { road: "Savoylands Close", walk: 17 },

  { road: "Burgundy Close", walk: 17 },

  { road: "Calvados Close", walk: 17 },

  { road: "Claret Close", walk: 17 },

  { road: "Hythedale Close", walk: 17 },

  { road: "Barchester Drive", walk: 17 },

  { road: "Westbury Close", walk: 17 },
  
  { road: "St Anne’s Road", walk: 11 },

  { road: "Parkgate Close", walk: 11 },

  { road: "St Anne’s Grove", walk: 11 },

  { road: "St Anne’s Gardens", walk: 11 },

  { road: "Maybank Grove", walk: 11 },

  { road: "Barkhill Road", walk: 11 },

  { road: "Kilgraston Gardens", walk: 11 },

  { road: "The Mews", walk: 11 },

  { road: "Rockmount Road", walk: 11 },

  { road: "The Orchard", walk: 11 },

  { road: "Sudley Grange", walk: 11 },

  { road: "Crofton", walk: 11 },

  { road: "Rosemont Road", walk: 11 },

  { road: "Hillview", walk: 11 },

  { road: "Kelton Grove", walk: 11 },

  { road: "Mersey Road", walk: 12 },

  { road: "Alma Road", walk: 12 },

  { road: "Mines Avenue", walk: 12 },

  { road: "Bentfield", walk: 12 },

  { road: "Errington Court", walk: 12 },

  { road: "Marlcroft Drive", walk: 12 },

  { road: "Rimsdale Close", walk: 12 },

  { road: "Lawnhurst Grove", walk: 12 },

  { road: "Capella Close", walk: 12 },

  { road: "Chatbrook Close", walk: 12 },

  { road: "Farnside Court", walk: 12 },

  { road: "Daneshill Close", walk: 12 },

  { road: "Carina Court", walk: 12 },

  { road: "Lentworth Court", walk: 12 },

  { road: "Minehead Road", walk: 12 },

  { road: "Lynmouth Road", walk: 12 },

  { road: "Bilston Road", walk: 12 },

  { road: "Dulverton Road", walk: 12 },

  { road: "Braunton Road", walk: 12 },

  { road: "Silverton Road", walk: 12 },

  { road: "Honiton Road", walk: 12 },

  { road: "Alston Road", walk: 12 },
  
  { road: "Belgrave Road", walk: 7 },

  { road: "Allington Street", walk: 7 },

  { road: "Bryanston Road", walk: 7 },

  { road: "Chetwynd Street", walk: 7 },

  { road: "Alman Court", walk: 7 },

  { road: "St Michael’s Road", walk: 7 },

  { road: "St Michael’s Church Road", walk: 7 },

  { road: "Southwood Road", walk: 7 },

  { road: "Alpass Road", walk: 7 },

  { road: "Sunbourne Road", walk: 7 },

  { road: "Springbourne Road", walk: 7 },

  { road: "Windbourne Road", walk: 7 },

  { road: "Rosebourne Close", walk: 7 },
  
  { road: "Tramway Road", walk: 7 },
  
  { road: "Burdett Street", walk: 7 },
  
  { road: "Borromeo Close", walk: 7 },

  { road: "Oakbourne Close", walk: 7 },
  
  { road: "Broadhurst Street", walk: 7 },
  
  { road: "Neilson Road", walk: 7 },

  { road: "Alwyn Street", walk: 8 },

  { road: "Rosslyn Street", walk: 8 },

  { road: "Sandhurst Street", walk: 8 },

  { road: "Errol Street", walk: 8 },

  { road: "Blythswood Street", walk: 8 },

  { road: "Lambton Road", walk: 8 },

  { road: "Colebrooke Road", walk: 8 },

  { road: "Buckland Street", walk: 8 },

  { road: "Hassop Way", walk: 8 },

  { road: "Ruthin Way", walk: 8 },

  { road: "Sandringham Road", walk: 8 },

  { road: "Alexandra Park", walk: 8 },

  { road: "Autumn Lodge", walk: 8 },
  
  { road: "138 - 224 Aigburth Road", walk: 10 },

  { road: "50 - 136 Aigburth Road", walk: 8 },

  { road: "1 - 23 Aigburth Road", walk: 8 },

  { road: "127 - 347 Aigburth Road", walk: 19 },

  { road: "138 - 224 Aigburth Road", walk: 10 },

  { road: "232 - 312 Aigburth Road", walk: 9 },

  { road: "53 - 125 Aigburth Road", walk: 9 },

  { road: "387 - 433 Aigburth Road", walk: 11 },

  { road: "318 - 380 Aigburth Road", walk: 12 },

  { road: "349 - 369 Aigburth Road", walk: 14 },
  

];

let currentRoad;

let score = 0;
let attempts = 0;

const roadCard = document.getElementById("roadCard");

const buttonsDiv = document.getElementById("buttons");

const result = document.getElementById("result");

const scoreText = document.getElementById("score");

function loadRoad() {

  const randomIndex = Math.floor(Math.random() * roads.length);

  currentRoad = roads[randomIndex];

  roadCard.textContent = currentRoad.road;

}

function checkAnswer(chosenWalk) {

  attempts++;

  if (chosenWalk === currentRoad.walk) {

    result.textContent = "✅ Correct";

    score++;

  } else {

    result.textContent =

      "❌ Wrong — " +

      currentRoad.road +

      " is Walk " +

      currentRoad.walk;

  }

  scoreText.textContent = "Score: " + score + "/" + attempts;

  loadRoad();

}

for (let i = 1; i <= 19; i++) {

  const button = document.createElement("button");

  button.textContent = i;

  button.onclick = function() {

    checkAnswer(i);

  };

  buttonsDiv.appendChild(button);

}

loadRoad();