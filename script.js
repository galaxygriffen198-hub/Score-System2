console.log("testing");
//variable declarations
const button = document.getElementById("button");
const header = document.getElementById("header");
const point = 1;
//let Name1 = document.getElementById("name1").textContent
//let Score1 =  Number(document.getElementById("score1").textContent)

// CHANGE PAGE BUTTONS
button.addEventListener("click", function() {
    function changePage() {
        window.location.href = "page2.html";    
    }
});
//CHANGE PLAYER 1 NAME // BLUE PLAYER
function changeName01() {
    let Name1 = prompt("Enter Player 1 name:");
    document.getElementById("name1").textContent = Name1;
    localStorage.setItem("name1", Name1);
}   
function changeScore01() {
    let Score1 = Number(prompt("Enter Player 1 score:"));
    document.getElementById("score1").textContent = Score1;
    localStorage.setItem("score1", Score1);
    if (isNaN(Score1)) {
        alert("Not a number");
    }
}
function plusScore01() {
    let Score1 = Number(document.getElementById("score1").textContent);
    Score1 += point;
    document.getElementById("score1").textContent = Score1;
    localStorage.setItem("score1", Score1);
}
function minusScore01() {
    let Score1 = Number(document.getElementById("score1").textContent);
    Score1 -= point;
    document.getElementById("score1").textContent = Score1;
    localStorage.setItem("score1", Score1);
}



// RED PLAYER 2


function changeName02() {
    let Name2 = prompt("Enter Player 2 name:");
    document.getElementById("name2").textContent = Name2;
    localStorage.setItem("name2", Name2);

}


function changeScore02() {
    let Score2 = Number(prompt("Enter Player 2 score:"));
    document.getElementById("score2").textContent = Score2;
    localStorage.setItem("score2", Score2);
    if (isNaN(Score2)) {
        alert("Not a number");
    }
}

function plusScore02() {
    let Score2 = Number(document.getElementById("score2").textContent);
    Score2 += point;
    document.getElementById("score2").textContent = Score2;
    localStorage.setItem("score2", Score2);
}

function minusScore02() {
    let Score2 = Number(document.getElementById("score2").textContent);
    Score2 -= point;
    document.getElementById("score2").textContent = Score2;
    localStorage.setItem("score2", Score2);
}

// GREEN PLAYER

function changeName03() {
    let Name3 = prompt("Enter Player 3 name:");
    document.getElementById("name3").textContent = Name3;
    localStorage.setItem("name3", Name3);

}


function changeScore03() {
    let Score3 = Number(prompt("Enter Player 3 score:"));
    document.getElementById("score3").textContent = Score3;
    localStorage.setItem("score3", Score3);
    if (isNaN(Score3)) {
        alert("Not a number");
    }
}

function plusScore03() {
    let Score3 = Number(document.getElementById("score3").textContent);
    Score3 += point;
    document.getElementById("score3").textContent = Score3;
    localStorage.setItem("score3", Score3);
}

function minusScore03() {
    let Score3 = Number(document.getElementById("score3").textContent);
    Score3 -= point;
    document.getElementById("score3").textContent = Score3;
    localStorage.setItem("score3", Score3);
}

// YELLOW PLAYER
function changeName04() {
    let Name4 = prompt("Enter Player 4 name:");
    document.getElementById("name4").textContent = Name4;
    localStorage.setItem("name4", Name4);

}
function changeScore04() {
    let Score4 = Number(prompt("Enter Player 4 score:"));
    document.getElementById("score4").textContent = Score4;
    localStorage.setItem("score4", Score4);
    if (isNaN(Score4)) {
        alert("Not a number");
    }
}
function plusScore04() {
    let Score4 = Number(document.getElementById("score4").textContent);
    Score4 += point;
    document.getElementById("score4").textContent = Score4;
    localStorage.setItem("score4", Score4);
}
function minusScore04() {
    let Score4 = Number(document.getElementById("score4").textContent);
    Score4 -= point;
    document.getElementById("score4").textContent = Score4;
    localStorage.setItem("score4", Score4);
}
// ORANGE PLAYER
function changeName05() {
    let Name5 = prompt("Enter Player 5 name:");
    document.getElementById("name5").textContent = Name5;
    localStorage.setItem("name5", Name5);

}
function changeScore05() {
    let Score5 = Number(prompt("Enter Player 5 score:"));
    document.getElementById("score5").textContent = Score5;
    localStorage.setItem("score5", Score5);
    if (isNaN(Score5)) {
        alert("Not a number");
    }
}
function plusScore05() {
    let Score5 = Number(document.getElementById("score5").textContent);
    Score5 += point;
    document.getElementById("score5").textContent = Score5;
    localStorage.setItem("score5", Score5);
}
function minusScore05() {
    let Score5 = Number(document.getElementById("score5").textContent);
    Score5 -= point;
    document.getElementById("score5").textContent = Score5;
    localStorage.setItem("score5", Score5);
}
// pink player
function changeName06() {
    let Name6 = prompt("Enter Player 6 name:");
    document.getElementById("name6").textContent = Name6;
    localStorage.setItem("name6", Name6);

}
function changeScore06() {
    let Score6 = Number(prompt("Enter Player 6 score:"));
    document.getElementById("score6").textContent = Score6;
    localStorage.setItem("score6", Score6);
    if (isNaN(Score6)) {
        alert("Not a number");
    }
}
function plusScore06() {
    let Score6 = Number(document.getElementById("score6").textContent);
    Score6 += point;
    document.getElementById("score6").textContent = Score6;
    localStorage.setItem("score6", Score6);
}
function minusScore06() {
    let Score6 = Number(document.getElementById("score6").textContent);
    Score6 -= point;
    document.getElementById("score6").textContent = Score6;
    localStorage.setItem("score6", Score6);
}
// auburn player
function changeName07() {
    let Name7 = prompt("Enter Player 7 name:");
    document.getElementById("name7").textContent = Name7;
    localStorage.setItem("name7", Name7);

}
function changeScore07() {
    let Score7 = Number(prompt("Enter Player 7 score:"));
    document.getElementById("score7").textContent = Score7;
    localStorage.setItem("score7", Score7);
    if (isNaN(Score7)) {
        alert("Not a number");
    }
}
function plusScore07() {
    let Score7 = Number(document.getElementById("score7").textContent);
    Score7 += point;
    document.getElementById("score7").textContent = Score7;
    localStorage.setItem("score7", Score7);
}
function minusScore07() {
    let Score7 = Number(document.getElementById("score7").textContent);
    Score7 -= point;
    document.getElementById("score7").textContent = Score7;
    localStorage.setItem("score7", Score7);
}
// purple player
function changeName08() {
    let Name8 = prompt("Enter Player 8 name:");
    document.getElementById("name8").textContent = Name8;
    localStorage.setItem("name8", Name8);
}   
function changeScore08() {
    let Score8 = Number(prompt("Enter Player 8 score:"));
    document.getElementById("score8").textContent = Score8;
    localStorage.setItem("score8", Score8);
    if (isNaN(Score8)) {
        alert("Not a number");
    }
}
function plusScore08() {
    let Score8 = Number(document.getElementById("score8").textContent);
    Score8 += point;
    document.getElementById("score8").textContent = Score8;
    localStorage.setItem("score8", Score8);
}
function minusScore08() {
    let Score8 = Number(document.getElementById("score8").textContent);
    Score8 -= point;
    document.getElementById("score8").textContent = Score8;
    localStorage.setItem("score8", Score8);
}
// magenta player
function changeName09() {
    let Name9 = prompt("Enter Player 9 name:");
    document.getElementById("name9").textContent = Name9;
    localStorage.setItem("name9", Name9);
}   
function changeScore09() {
    let Score9 = Number(prompt("Enter Player 9 score:"));
    document.getElementById("score9").textContent = Score9;
    localStorage.setItem("score9", Score9);
    if (isNaN(Score9)) {
        alert("Not a number");
    }
}
function plusScore09() {
    let Score9 = Number(document.getElementById("score9").textContent);
    Score9 += point;
    document.getElementById("score9").textContent = Score9;
    localStorage.setItem("score9", Score9);
}
function minusScore09() {
    let Score9 = Number(document.getElementById("score9").textContent);
    Score9 -= point;
    document.getElementById("score9").textContent = Score9;
    localStorage.setItem("score9", Score9);
}
// teal player
function changeName10() {
    let Name10 = prompt("Enter Player 10 name:");
    document.getElementById("name10").textContent = Name10;
    localStorage.setItem("name10", Name10);
}   
function changeScore10() {
    let Score10 = Number(prompt("Enter Player 10 score:"));
    document.getElementById("score10").textContent = Score10;
    localStorage.setItem("score10", Score10);
    if (isNaN(Score10)) {
        alert("Not a number");
    }
}
function plusScore10() {
    let Score10 = Number(document.getElementById("score10").textContent);
    Score10 += point;
    document.getElementById("score10").textContent = Score10;
    localStorage.setItem("score10", Score10);
}
function minusScore10() {
    let Score10 = Number(document.getElementById("score10").textContent);
    Score10 -= point;
    document.getElementById("score10").textContent = Score10;
    localStorage.setItem("score10", Score10);
}
// A - 11 player
function changeName11() {
    let Name11 = prompt("Enter Player 11 name:");
    document.getElementById("name11").textContent = Name11;
    localStorage.setItem("name11", Name11);
}   
function changeScore11() {
    let Score11 = Number(prompt("Enter Player 11 score:"));
    document.getElementById("score11").textContent = Score11;
    localStorage.setItem("score11", Score11);
    if (isNaN(Score11)) {
        alert("Not a number");
    }
}
function plusScore11() {
    let Score11 = Number(document.getElementById("score11").textContent);
    Score11 += point;
    document.getElementById("score11").textContent = Score11;
    localStorage.setItem("score11", Score11);
}
function minusScore11() {
    let Score11 = Number(document.getElementById("score11").textContent);
    Score11 -= point;
    document.getElementById("score11").textContent = Score11;
    localStorage.setItem("score11", Score11);
}
// b - 12 player
function changeName12() {
    let Name12 = prompt("Enter Player 12 name:");
    document.getElementById("name12").textContent = Name12;
    localStorage.setItem("name12", Name12);
}   
function changeScore12() {
    let Score12 = Number(prompt("Enter Player 12 score:"));
    document.getElementById("score12").textContent = Score12;
    localStorage.setItem("score12", Score12);
    if (isNaN(Score12)) {
        alert("Not a number");
    }
}
function plusScore12() {
    let Score12 = Number(document.getElementById("score12").textContent);
    Score12 += point;
    document.getElementById("score12").textContent = Score12;
    localStorage.setItem("score12", Score12);
}
function minusScore12() {
    let Score12 = Number(document.getElementById("score12").textContent);
    Score12 -= point;
    document.getElementById("score12").textContent = Score12;
    localStorage.setItem("score12", Score12);
}
// c - 13 player
function changeName13() {
    let Name13 = prompt("Enter Player 13 name:");
    document.getElementById("name13").textContent = Name13;
    localStorage.setItem("name13", Name13);
}   
function changeScore13() {
    let Score13 = Number(prompt("Enter Player 13 score:"));
    document.getElementById("score13").textContent = Score13;
    localStorage.setItem("score13", Score13);
    if (isNaN(Score13)) {
        alert("Not a number");
    }
}
function plusScore13() {
    let Score13 = Number(document.getElementById("score13").textContent);
    Score13 += point;
    document.getElementById("score13").textContent = Score13;
    localStorage.setItem("score13", Score13);
}
function minusScore13() {
    let Score13 = Number(document.getElementById("score13").textContent);
    Score13 -= point;
    document.getElementById("score13").textContent = Score13;
    localStorage.setItem("score13", Score13);
}
// d - 14 player
function changeName14() {
    let Name14 = prompt("Enter Player 14 name:");
    document.getElementById("name14").textContent = Name14;
    localStorage.setItem("name14", Name14);
}   
function changeScore14() {
    let Score14 = Number(prompt("Enter Player 14 score:"));
    document.getElementById("score14").textContent = Score14;
    localStorage.setItem("score14", Score14);
    if (isNaN(Score14)) {
        alert("Not a number");
    }
}
function plusScore14() {
    let Score14 = Number(document.getElementById("score14").textContent);
    Score14 += point;
    document.getElementById("score14").textContent = Score14;
    localStorage.setItem("score14", Score14);
}
function minusScore14() {
    let Score14 = Number(document.getElementById("score14").textContent);
    Score14 -= point;
    document.getElementById("score14").textContent = Score14;
    localStorage.setItem("score14", Score14);
}
// e - 15 player
function changeName15() {
    let Name15 = prompt("Enter Player 15 name:");
    document.getElementById("name15").textContent = Name15;
    localStorage.setItem("name15", Name15);
}   
function changeScore15() {
    let Score15 = Number(prompt("Enter Player 15 score:"));
    document.getElementById("score15").textContent = Score15;
    localStorage.setItem("score15", Score15);
    if (isNaN(Score15)) {
        alert("Not a number");
    }
}
function plusScore15() {
    let Score15 = Number(document.getElementById("score15").textContent);
    Score15 += point;
    document.getElementById("score15").textContent = Score15;
    localStorage.setItem("score15", Score15);
}
function minusScore15() {
    let Score15 = Number(document.getElementById("score15").textContent);
    Score15 -= point;
    document.getElementById("score15").textContent = Score15;
    localStorage.setItem("score15", Score15);
}
// f - 16 player
function changeName16() {
    let Name16 = prompt("Enter Player 16 name:");
    document.getElementById("name16").textContent = Name16;
    localStorage.setItem("name16", Name16);
}   
function changeScore16() {
    let Score16 = Number(prompt("Enter Player 16 score:"));
    document.getElementById("score16").textContent = Score16;
    localStorage.setItem("score16", Score16);
    if (isNaN(Score16)) {
        alert("Not a number");
    }
}
function plusScore16() {
    let Score16 = Number(document.getElementById("score16").textContent);
    Score16 += point;
    document.getElementById("score16").textContent = Score16;
    localStorage.setItem("score16", Score16);
}
function minusScore16() {
    let Score16 = Number(document.getElementById("score16").textContent);
    Score16 -= point;
    document.getElementById("score16").textContent = Score16;
    localStorage.setItem("score16", Score16);
}
// g - 17 player
function changeName17() {
    let Name17 = prompt("Enter Player 17 name:");
    document.getElementById("name17").textContent = Name17;
    localStorage.setItem("name17", Name17);
}   
function changeScore17() {
    let Score17 = Number(prompt("Enter Player 17 score:"));
    document.getElementById("score17").textContent = Score17;
    localStorage.setItem("score17", Score17);
    if (isNaN(Score17)) {
        alert("Not a number");
    }
}
function plusScore17() {
    let Score17 = Number(document.getElementById("score17").textContent);
    Score17 += point;
    document.getElementById("score17").textContent = Score17;
    localStorage.setItem("score17", Score17);
}
function minusScore17() {
    let Score17 = Number(document.getElementById("score17").textContent);
    Score17 -= point;
    document.getElementById("score17").textContent = Score17;
    localStorage.setItem("score17", Score17);
}
// h - 18 player
function changeName18() {
    let Name18 = prompt("Enter Player 18 name:");
    document.getElementById("name18").textContent = Name18;
    localStorage.setItem("name18", Name18);
}   
function changeScore18() {
    let Score18 = Number(prompt("Enter Player 18 score:"));
    document.getElementById("score18").textContent = Score18;
    localStorage.setItem("score18", Score18);
    if (isNaN(Score18)) {
        alert("Not a number");
    }
}
function plusScore18() {
    let Score18 = Number(document.getElementById("score18").textContent);
    Score18 += point;
    document.getElementById("score18").textContent = Score18;
    localStorage.setItem("score18", Score18);
}
function minusScore18() {
    let Score18 = Number(document.getElementById("score18").textContent);
    Score18 -= point;
    document.getElementById("score18").textContent = Score18;
    localStorage.setItem("score18", Score18);
}
// i - 19 player
function changeName19() {
    let Name19 = prompt("Enter Player 19 name:");
    document.getElementById("name19").textContent = Name19;
    localStorage.setItem("name19", Name19);
}   
function changeScore19() {
    let Score19 = Number(prompt("Enter Player 19 score:"));
    document.getElementById("score19").textContent = Score19;
    localStorage.setItem("score19", Score19);
    if (isNaN(Score19)) {
        alert("Not a number");
    }
}
function plusScore19() {
    let Score19 = Number(document.getElementById("score19").textContent);
    Score19 += point;
    document.getElementById("score19").textContent = Score19;
    localStorage.setItem("score19", Score19);
}
function minusScore19() {
    let Score19 = Number(document.getElementById("score19").textContent);
    Score19 -= point;
    document.getElementById("score19").textContent = Score19;
    localStorage.setItem("score19", Score19);
}
// j - 20 player
function changeName20() {
    let Name20 = prompt("Enter Player 20 name:");
    document.getElementById("name20").textContent = Name20;
    localStorage.setItem("name20", Name20);
}   
function changeScore20() {
    let Score20 = Number(prompt("Enter Player 20 score:"));
    document.getElementById("score20").textContent = Score20;
    localStorage.setItem("score20", Score20);
    if (isNaN(Score20)) {
        alert("Not a number");
    }
}
function plusScore20() {
    let Score20 = Number(document.getElementById("score20").textContent);
    Score20 += point;
    document.getElementById("score20").textContent = Score20;
    localStorage.setItem("score20", Score20);
}
function minusScore20() {
    let Score20 = Number(document.getElementById("score20").textContent);
    Score20 -= point;
    document.getElementById("score20").textContent = Score20;
    localStorage.setItem("score20", Score20);
}
//function saveChanges() {/////////////////////////////////////////////////////////////////////////////////

    





//LOCAL STORAGE
window.onload = function() {  
// blue 1
    const storedName1 = localStorage.getItem("name1");
    if (storedName1) 
        document.getElementById("name1").textContent = storedName1;

    const storedScore1 = localStorage.getItem("score1");
    if (storedScore1) {
        document.getElementById("score1").textContent = storedScore1;
// red 2
    const storedName2 = localStorage.getItem("name2");
    if (storedName2) 
        document.getElementById("name2").textContent = storedName2;

      const storedScore2 = localStorage.getItem("score2");
    if (storedScore2) 
        document.getElementById("score2").textContent = storedScore2;
  // green 3
         const storedName3 = localStorage.getItem("name3");
    if (storedName3) 
        document.getElementById("name3").textContent = storedName3;

      const storedScore3 = localStorage.getItem("score3");
    if (storedScore3) 
        document.getElementById("score3").textContent = storedScore3;

    // yellow 4
         const storedName4 = localStorage.getItem("name4");
    if (storedName4) 
        document.getElementById("name4").textContent = storedName4;

      const storedScore4 = localStorage.getItem("score4");
    if (storedScore4) 
        document.getElementById("score4").textContent = storedScore4;
     // orange 5
         const storedName5 = localStorage.getItem("name5");
    if (storedName5) 
        document.getElementById("name5").textContent = storedName5;

      const storedScore5 = localStorage.getItem("score5");
    if (storedScore5) 
        document.getElementById("score5").textContent = storedScore5;
    // pink 6
    const storedName6 = localStorage.getItem("name6");
    if (storedName6) 
        document.getElementById("name6").textContent = storedName6;

      const storedScore6 = localStorage.getItem("score6");
    if (storedScore6) 
        document.getElementById("score6").textContent = storedScore6;
        // auburn 7
    const storedName7 = localStorage.getItem("name7");
    if (storedName7) 
        document.getElementById("name7").textContent = storedName7;

      const storedScore7 = localStorage.getItem("score7");
    if (storedScore7) 
        document.getElementById("score7").textContent = storedScore7;
    }
         // purple 8
    const storedName8 = localStorage.getItem("name8");
    if (storedName8) 
        document.getElementById("name8").textContent = storedName8;

      const storedScore8 = localStorage.getItem("score8");
    if (storedScore8) 
        document.getElementById("score8").textContent = storedScore8;
// magenta 9
    const storedName9 = localStorage.getItem("name9");
    if (storedName9) 
        document.getElementById("name9").textContent = storedName9;

      const storedScore9 = localStorage.getItem("score9");
    if (storedScore9) 
        document.getElementById("score9").textContent = storedScore9;   
// teal 10 
    const storedName10 = localStorage.getItem("name10");
    if (storedName10) 
        document.getElementById("name10").textContent = storedName10;

      const storedScore10 = localStorage.getItem("score10");
    if (storedScore10) 
        document.getElementById("score10").textContent = storedScore10;   
// a 11
    const storedName11 = localStorage.getItem("name11");
    if (storedName11) 
        document.getElementById("name11").textContent = storedName11;

      const storedScore11 = localStorage.getItem("score11");
    if (storedScore11) 
        document.getElementById("score11").textContent = storedScore11; 
// b 12
    const storedName12 = localStorage.getItem("name12");
    if (storedName12) 
        document.getElementById("name12").textContent = storedName12;

      const storedScore12 = localStorage.getItem("score12");
    if (storedScore12) 
        document.getElementById("score12").textContent = storedScore12; 
// c 13
    const storedName13 = localStorage.getItem("name13");
    if (storedName13) 
        document.getElementById("name13").textContent = storedName13;

      const storedScore13 = localStorage.getItem("score13");
    if (storedScore13) 
        document.getElementById("score13").textContent = storedScore13; 
// d 14
    const storedName14 = localStorage.getItem("name14");
    if (storedName14) 
        document.getElementById("name14").textContent = storedName14;

      const storedScore14 = localStorage.getItem("score14");
    if (storedScore14) 
        document.getElementById("score14").textContent = storedScore14; 
// e 15
    const storedName15 = localStorage.getItem("name15");
    if (storedName15) 
        document.getElementById("name15").textContent = storedName15;

      const storedScore15 = localStorage.getItem("score15");
    if (storedScore15) 
        document.getElementById("score15").textContent = storedScore15; 
// f 16
    const storedName16 = localStorage.getItem("name16");
    if (storedName16) 
        document.getElementById("name16").textContent = storedName16;

      const storedScore16 = localStorage.getItem("score16");
    if (storedScore16) 
        document.getElementById("score16").textContent = storedScore16; 
// g 17
    const storedName17 = localStorage.getItem("name17");
    if (storedName17) 
        document.getElementById("name17").textContent = storedName17;

      const storedScore17 = localStorage.getItem("score17");
    if (storedScore17) 
        document.getElementById("score17").textContent = storedScore17; 
// h 18
    const storedName18 = localStorage.getItem("name18");
    if (storedName18) 
        document.getElementById("name18").textContent = storedName18;

      const storedScore18 = localStorage.getItem("score18");
    if (storedScore18) 
        document.getElementById("score18").textContent = storedScore18; 
// i 19
    const storedName19 = localStorage.getItem("name19");
    if (storedName19) 
        document.getElementById("name19").textContent = storedName19;

      const storedScore19 = localStorage.getItem("score19");
    if (storedScore19) 
        document.getElementById("score19").textContent = storedScore19; 
// j 20
    const storedName20 = localStorage.getItem("name20");
    if (storedName20) 
        document.getElementById("name20").textContent = storedName20;

      const storedScore20 = localStorage.getItem("score20");
    if (storedScore20) 
        document.getElementById("score20").textContent = storedScore20; 

      };

let Name1 = localStorage.getItem("player1") || "player1"

 let Blue = {
    Name1: localStorage.getItem("player1") || "player1",
    Score1: Number(document.getElementById("score1").textContent)
}


console.log(Name1); 

//function ToggleTheme() {
//document.body.classList.toggle("dark");

//if (document.body.classList.contains("dark")) {
//document.getElementById("toggle").textContent= "Light";
//}
//else {
  //  document.getElementById("toggle").textContent= "Dark";
//}



//console.log("Appearance changed")
//}

