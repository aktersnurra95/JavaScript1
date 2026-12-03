# Examination - Quiz Engine
A simple quiz engine built with JavaScript for my Javascript 1 course assignment.

> [!important]
> ## How to run the project
> 1. Open the `examination` folder in VS Code with the Live Server extension installed.
> 2. Right click `index.html` and choose `Open with Live Server`.

> [!note]
> ## Capabilities
> The script accepts a JSON file with the following structure, all keys are required for the respective question type:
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
