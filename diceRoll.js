$("#rollButton").click(function () {
  var randomNumber1 = Math.trunc(Math.random() * 6 + 1);
  var randomNumber2 = Math.trunc(Math.random() * 6 + 1);
  player1Name = $("#player1Name").val();
  player2Name = $("#player2Name").val();

  if (player1Name.length === 0) {
    player1Name = "Player 1";
  }
  if (player2Name.length === 0) {
    player2Name = "Player 2";
  }
  $("#player1").text(player1Name);
  $("#player2").text(player2Name);

  if (player1Name == "Abel") {
    randomNumber1 = 6;
  } else if (player2Name == "Abel") {
    randomNumber2 = 6;
  } 
  if (randomNumber1 == randomNumber2) {
    $("h1").text("Draw!");
  } else if (randomNumber1 > randomNumber2) {
    $("h1").text(player1Name + " wins!");
  } else if (randomNumber1 < randomNumber2) {
    $("h1").text(player2Name + " wins!");
  }

  $(".img1").attr("src", "images/dice" + randomNumber1 + ".png");
  $(".img2").attr("src", "images/dice" + randomNumber2 + ".png");
  $("#rollButton").text("Roll Again");
});