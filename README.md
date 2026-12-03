# Examination - Quiz Engine
A simple quiz engine built with JavaScript for my Javascript 1 course assignment.

> [!important]
> ## How to run the project
> 1. Open the `examination` folder in VS Code with the Live Server extension installed.
> 2. Right click `index.html` and choose `Open with Live Server`.

> [!note]
> ## Capabilities
> The engine diplays one question at the time and corrects them after the user clicks next, at the end it displays all questions and answers as well as your answers.
> The script accepts a JSON file with questions in the following structure, it consists of an array, each question is an object in the array with the default keys: id, type and text. All questions also have specific keys that are required for their respective type.  
> Example:
> ```json
> [
>   {
>     "id": 1,
>     "type": "single",
>     "text": "Vilket år kom JavaScript?",
>     "options": [
>       "1991",
>       "1995",
>       "2001"
>     ],
>     "answer": 1
>   },
>   {
>     "id": 2,
>     "type": "multiple",
>     "text": "Vilka av dessa är arraymetoder?",
>     "options": [
>       "push",
>       "trim",
>       "slice",
>       "toUpperCase"
>     ],
>     "answer": [
>       0,
>       2
>     ]
>   },
>   {
>     "id": 3,
>     "type": "text",
>     "text": "Vilket nyckelord skapar en konstant?",
>     "answer": "const"
>   },
>   {
>     "id": 4,
>     "type": "boolean",
>     "text": "Metoden toUpperCase() ändrar den sträng den anropas på.",
>     "answer": false
>   },
>   {
>     "id": 5,
>     "type": "scale",
>     "text": "Hur svår tycker du att kursen är hittills?",
>     "min": 1,
>     "max": 10
>   }
> ]
> ```
>
> Before running the quiz the engine will try to validate the structure of the JSON data.  
> It displays any error to the user with more information sometimes available in the console.
> Some errors being checked for are:
> - JSON file not available/reachable
> - JSON contains an array of questions
> - Array contains at least one object that is not null (a question)
> - All questions contain the default keys
> - All questions have a supported type
> - All questions contain their type specific keys
> - Question IDs are in sequence

> ## Improvements
> Engine does not contain any of the requirements for VG, realized to late how many extra features were required and decided to polish my existing code with the remaining time.  
> I wanted to reverse my checkAnswer function to check the question from the perspective of the questions data instead of from the forms perspective. As that makes more sense logically. I think that could make the code more efficient and readable/comprehensible.