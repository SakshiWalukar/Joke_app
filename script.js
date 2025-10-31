const p = document.getElementById('joke');
const custom = document.getElementById('Custom');
const p1s = document.querySelectorAll(".p1");
const box = document.querySelectorAll('.category');

async function getJokes() {
  let category = "Any";
  if (custom.checked) {
    const selected = Array.from(box)
      .filter(b => b.checked)
      .map(b => b.value);
    category = selected.join(",") || "Any";
  }

  const language = document.getElementById('language').value;
  const amount = document.getElementById('amount').value || 1;

  const response = await fetch(`https://v2.jokeapi.dev/joke/${category}?lang=${language}&amount=${amount}`);
  const data = await response.json();

  let output = "";

  if (data.jokes) {
    data.jokes.forEach(joke => {
      if (joke.type === "single") {
        output += `• ${joke.joke}\n\n`;
      } else {
        output += `• ${joke.setup}\n${joke.delivery}\n\n`;
      }
    });
  } else {
    if (data.type === "single") {
      output = data.joke;
    } else if (data.type === "twopart") {
      output = `${data.setup}\n${data.delivery}`;
    }
  }

  p.innerText = output || "No jokes found!";
}

function Custom() {
  if (custom.checked) {
    p1s.forEach(el => el.style.color = "black");
  } else {
    p1s.forEach(el => el.style.color = "gray");
  }
}

Custom();
