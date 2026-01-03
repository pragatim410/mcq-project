function calculateScore() {
    let score = 0;

    const correctAnswers = {
    q1: "b",
    q2: "b",
    q3: "b",
    q4: "b",
    q5: "c",
    q6: "c",
    q7: "b",
    q8: "c",
    q9: "b",
    q10: "c",
    q11: "b",
    q12: "b",
    q13: "a",
    q14: "b",
    q15: "a",
    q16: "c",
    q17: "b",
    q18: "c",
    q19: "a",
    q20: "a"
};

    };

    for (let q in correctAnswers) {
        let selectedOption = document.querySelector(`input[name="${q}"]:checked`);
        if (selectedOption && selectedOption.value === correctAnswers[q]) {
            score++;
        }
    }

    document.getElementById("result").innerHTML =
        "Your Score: " + score + " / 10";

    document.getElementById("feedback").style.display = "block";
}

function submitFeedback() {
    alert("Thank you for your feedback!");
}
