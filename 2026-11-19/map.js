const response = await fetch('https://opentdb.com/api.php?amount=10&type=multiple');
const { results: data } = await response.json();

const questions = data.map(question => ({ type: question.type, question: question.question, answer: question.correct_answer, options: question.incorrect_answers }));
console.log(questions);
