const elements = {
  'question': document.querySelector('.question'),
  'options': document.querySelector('.options')
};
// keys to check for in questions array
// checks all questions for default keys
// and by 'type' for any additional keys
const expectedKeys = {
  'default': ['id', 'type', 'text'],
  'single': ['options', 'answer'],
  'multiple': ['options', 'answer'],
  'text': ['answer'],
  'boolean': ['answer'],
  'scale': ['min', 'max']
};
//path or URL to questions (json file)
const questions = await fetchQuestions('questions.json');
const form = createForm();

let currentQuestion;
let currentQuestionIndex = -1;
let correctAnswers = 0;
let allAnswers = []; //history of all answers

//check questions for faults then start quiz
if (!Array.isArray(questions)) {
  throw elements.options.innerHTML = new Error(`"${questions}" är inte en array`);
}
else {
  questions.forEach((question, i) => {
    const { id, type } = question;
    //check if the question is an object and that the object is not null
    if (typeof question !== 'object' || question === null) {
      throw elements.options.innerHTML = new Error(`Fråga ${i + 1} är inte ett objekt`);
    }
    //check if each question contains the specified keys in expectedKeys[default]
    const keys = Object.keys(question);
    const missing = expectedKeys.default.filter((key) => !keys.includes(key));
    if (missing.length > 0) {
      throw elements.options.innerHTML = new Error(`Fråga ${i + 1} saknar: ${missing.join(", ")}`);
    }
    //check if the question has the correct id in sequence
    else if (id != i + 1) {
      throw elements.options.innerHTML = new Error(`Fråga ${i + 1} har fel id (${id})`);
    }
    //check if each question contains a supported type value
    else if (!Object.keys(expectedKeys).slice(1).includes(type)) {
      throw elements.options.innerHTML = new Error(`Fråga ${i + 1} har ogiltig type: ${type}`);
    }
    else {
      //check if each question contains the specified keys in expectedKeys['type']
      const missing = expectedKeys[type].filter((key) => !keys.includes(key));
      if (missing.length > 0) {
        throw elements.options.innerHTML = new Error(`Fråga ${i + 1} saknar: ${missing.join(", ")}`);
      }
    }
  });
  //Start quiz
  nextQuestion();
}

async function fetchQuestions(location) {
  try {
    const response = await fetch(location);
    if (!response.ok) {
      throw elements.options.innerHTML = new Error(response.status);
    }
    return await response.json();
  }
  catch (error) {
    throw elements.options.innerHTML = new Error(error);
  }
};

//if not last question, increment currentQuestion and run printQuestion
function nextQuestion() {
  if (currentQuestionIndex >= questions.length - 1) {
    console.log('Sista frågan');
    printScore();
    return;
  }
  currentQuestionIndex++;
  currentQuestion = questions[currentQuestionIndex];
  printQuestion();
  printOptions();
}

//prints the current question to html
function printQuestion() {
  elements.question.innerHTML = `
  <h3>Fråga ${currentQuestion.id} av ${questions.length}</h3>
  <p><b>${currentQuestion.text}</b></p>
  `;
}

//creates a new form, appends it to html, adds an eventListener and returns it
function createForm() {
  const form = document.createElement('form');
  elements.options.append(form);
  form.addEventListener('submit', checkAnswer);
  return form;
}

//prints options for current question to html depending on type
function printOptions() {
  let html = '';
  switch (currentQuestion.type) {
    case 'single':
      html = createMultipleOptions('radio');
      break;
    case 'multiple':
      html = createMultipleOptions('checkbox');
      break;
    case 'text':
      html = `<label><input type="text" name="option"></label>`;
      break;
    case 'boolean':
      html = `<label><input type="radio" name="option" value="1">Sant</label><br>
      <label><input type="radio" name="option" value="0">Falskt</label><br>`;
      break;
    case 'scale':
      html = `<input type="range" name="option" list="values" min="${currentQuestion.min}" max="${currentQuestion.max}" value="0">`;
      html += `<datalist id="values">`;
      for (let i = currentQuestion.min; i <= currentQuestion.max; i++) {
        html += `<option value="${i}" label="${i}"></option>`;
      }
      html += `</datalist>`;
      break;
    default:
      html = 'Frågetyp inte igenkänd';
  }
  html += `<div class="submitContainer"><input type="submit" class="submit" value="Nästa fråga"></div>`;
  form.innerHTML = html;
}

//creates multiple radio/checkboxes for multi option questions
function createMultipleOptions(inputType) {
  let html = '';
  currentQuestion.options.forEach((option, i) => {
    html += `<label><input type="${inputType}" name="option" value="${i}">${option}</label><br>`;
  });
  return html;
}

//check answer then print next question
function checkAnswer(event) {
  event.preventDefault();
  const answers = currentQuestion.answer;
  let multiTempPoints = 0;

  for (let { type, value, checked } of form.elements) {
    //skip elements with type submit and checked radio/checkboxes
    if (type === 'submit' || ((type === 'radio' || type === 'checkbox') && !checked)) continue;

    //do something for each answer type and add answer to allAnswers array
    switch (type) {
      case 'radio': //if single answer or bool, compare value to answer
        isCorrect(value == answers, value);
        break;
      case 'checkbox': //if multi answer question
        //initialize an object at current spot in the allAnswers array if none exist
        if (typeof allAnswers[currentQuestionIndex] === 'undefined') {
          allAnswers[currentQuestionIndex] = {};
        }
        //check if answer (json answers) contains current value and add returned value to the key 'value'
        //in the previously initialized object, store returned value in multiTempPoints
        multiTempPoints += isCorrect(answers.includes(Number(value)), value, true);
        break;
      case 'text':
        //trim and lowercase answer and check against the question's answer
        isCorrect(value.toString().toLowerCase().trim() == answers, value);
        break;
      case 'range':
        //only log answer since scale questions don't have an answers
        logAnswer({ 'answer': value });
        break;
      default:
        console.warn('not a defined type');
    }
  }
  //Add stored points from a multi answer questions if positive
  if (multiTempPoints > 0) {
    correctAnswers += multiTempPoints;
  }

  nextQuestion();
}

//check if value is true, 
function isCorrect(correct = true, value, multi = false) {
  if (correct && !multi) {
    console.log('Rätt svar!');
    correctAnswers++;
  } else if (!correct) {
    console.log('Fel svar!');
  }
  if (multi) {
    allAnswers[currentQuestionIndex][value] = correct;
    //if its a multi answer question return 1 if correct and -1 if incorrect
    if (correct) {
      console.log('Rätt svar!');
      return 1;
    }
    else {
      console.log('Fel svar!');
      return -1;
    }
  }
  else if (value != undefined) {
    logAnswer({ 'correct': correct, 'answer': value });
  }
  else {
    logAnswer(correct);
  }
}

function logAnswer(whatToAdd) {
  allAnswers[currentQuestionIndex] = whatToAdd;
}

//CALCULATE MAX POINTS FROM QUESTIONS AMOUNT OF ANSWERS

function calculateMaxPoints() {
  let count = 0;
  for (const { answer } of questions) {
    if (answer !== undefined) {
      count += Array.isArray(answer) ? answer.length : 1;
    }
  }
  return count;
}

//writes out all questions and answers with a loop,
//for each question: marks the correct answer as green,
//marks a wrong answer as red and marks the selected answer(s)
//with a bold outline
function printScore() {
  const maxPoints = calculateMaxPoints();
  if (correctAnswers == 0) {
    elements.question.textContent = `Du fick alla fel! ☹️ (${correctAnswers}/${maxPoints})`;
  } else if (correctAnswers == maxPoints) {
    elements.question.textContent = `Grattis, du fick alla rätt! (${correctAnswers}/${maxPoints})`;
  } else {
    elements.question.textContent = `Antal rätt: ${correctAnswers}/${maxPoints}`;
  }

  elements.options.innerHTML = '';

  questions.forEach(({ id, type, text, options, answer, min, max }, i) => {
    const questionAnswer = document.createElement('div');
    elements.options.append(questionAnswer);

    let html = `<p>${id}: ${text}</p>`;

    switch (type) {
      case 'single':
        if (allAnswers[i]?.correct) {
          questionAnswer.classList.add('green');
        }
        options.forEach((option, j) => {
          let color = '';
          if (j == answer && j == allAnswers[i]?.answer) {
            color = 'green select';
          } else if (j == answer && !allAnswers[i]?.correct) {
            color = 'green';
          }
          else if (j == allAnswers[i]?.answer) {
            color = 'red select';
          }
          html += `<p class="option ${color}">${option}</p>`;
        });
        break;
      case 'multiple':
        questionAnswer.classList.add('green');
        options.forEach((option, j) => {
          let color = '';
          if (allAnswers[i]?.[j]) {
            color = 'green select';
          }
          else if (allAnswers[i]?.[j] == false) {
            color = 'red select';
            questionAnswer.classList.remove('green');
          }
          else if (answer.includes(j)) {
            color = 'green';
            questionAnswer.classList.remove('green');
          }
          html += `<p class="option ${color}">${option}</p>`;
        });
        break;
      case 'text':
      case 'boolean':
        html += `<p class="text">Rätt svar: ${answer}</p>`;
        if (typeof allAnswers[i] !== 'undefined') {
          if (type == 'text') {
            if (allAnswers[i].answer.trim() != "") {
              html += `<p class="text">Du svarade: ${allAnswers[i].answer.trim()}</p>`;
            }
            else {
              html += `<p class="text">Du svarade inte på frågan.</p>`;
            }
          }
          else {
            html += `<p class="text">Du svarade: ${allAnswers[i].answer == true}</p>`;
          }
          if (allAnswers[i].correct) {
            questionAnswer.classList.add('green');
          }
        }
        else {
          html += `<p class="text">Du svarade inte på frågan.</p>`;
        }
        break;
      case 'scale':
        html += `<p class="scaleRange">(${min}-${max})</p><p class="text">Du svarade: ${allAnswers[i].answer}</p>`;
        questionAnswer.classList.add('black');
        break;
    }
    questionAnswer.innerHTML = html;
  });
}