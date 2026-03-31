let current = 0;
let score = 0;
let results = [];

function startTest(){
    const name = document.getElementById("name").value;
    if(name === ""){
        alert("Атыңды енгіз!");
        return;
    }

    document.querySelector(".grid").style.display="none";
    document.getElementById("quiz").classList.remove("hidden");

    showQuestion();
}

function showQuestion(){
    let q = questions[current];
    document.getElementById("question").innerText = q.question;

    let answersDiv = document.getElementById("answers");
    answersDiv.innerHTML = "";

    q.answers.forEach((ans,index)=>{
        let btn = document.createElement("button");
        btn.innerText = ans;

        btn.onclick = ()=>{
            if(index === q.correct){
                score++;
                btn.style.background = "green";
            } else {
                btn.style.background = "red";
            }

            setTimeout(nextQuestion, 500);
        };

        answersDiv.appendChild(btn);
    });
}

function nextQuestion(){
    current++;

    if(current < questions.length){
        showQuestion();
    } else {
        document.getElementById("quiz").classList.add("hidden");
        document.getElementById("result").classList.remove("hidden");

        document.getElementById("score").innerText = score + " / 40";

        results.push(score);
        updateStats();
    }
}

function updateStats(){
    let avg = results.reduce((a,b)=>a+b,0)/results.length;
    document.getElementById("stats").innerText =
        "Орташа балл: " + avg.toFixed(1);
}

function restart(){
    current = 0;
    score = 0;

    document.getElementById("result").classList.add("hidden");
    document.querySelector(".grid").style.display="flex";
}

function askAI(){
    let q = document.getElementById("aiQuestion").value;

    let answer = "Қысқаша түсіндірме: " + q + " биология пәніне қатысты маңызды тақырып.";

    document.getElementById("aiAnswer").innerText = answer;
}