Online Quiz Application
1. Project Title
Online Quiz Application

2. Introduction
The Online Quiz Application is a web-based application developed using HTML, CSS, and JavaScript. It allows users to participate in a multiple-choice quiz and automatically calculates their score and percentage.

The application provides a simple and user-friendly interface for conducting online quizzes.

3. Objectives
The main objectives of this project are:

To develop a simple online quiz system.
To allow users to answer multiple-choice questions.
To calculate the score automatically.
To display the final percentage.
To determine whether the user has passed or failed.
To provide an easy-to-use interface.
4. Technologies Used
HTML5
CSS3
JavaScript
GitHub
5. Features
User name input
Multiple-choice questions
Interactive answer selection
Automatic score calculation
Percentage calculation
Pass/Fail result
Restart quiz functionality
Responsive design
6. System Requirements
Hardware
Computer or laptop
Minimum 2 GB RAM
Software
Any modern web browser
Visual Studio Code or another code editor
Git/GitHub account
7. Project Structure
online-quiz-application/
│
├── README.md
├── index.html
├── style.css
├── script.js
│
├── testbench/
│   └── test-cases.md
│
└── simulation/
    └── simulation-output.md

8. Working Principle
The user opens the application.
The user enters their name.
The user clicks the Start Quiz button.
A question with four options is displayed.
The user selects one option.
The application checks the selected answer.
The score is updated.
The next question is displayed.
After the final question, the application calculates the percentage.
The final result is displayed as PASS or FAIL.
9. Algorithm
START

Display Online Quiz Application

Input user name

IF name is empty
    Display error message
ELSE
    Initialize score = 0
    Display first question

    FOR each question
        Display question and options
        Get user's answer

        IF answer is correct
            Increase score by 1
        END IF

        Display next question
    END FOR

    Calculate percentage

    IF percentage >= 50
        Display PASS
    ELSE
        Display FAIL
    END IF

END

10. Testbench
The application was tested using different input conditions.

Test Case	Input	Expected Result	Status
TC01	Empty name	Error message displayed	PASS
TC02	Valid name	Quiz starts	PASS
TC03	Correct answer	Score increases	PASS
TC04	Wrong answer	Score does not increase	PASS
TC05	No option selected	Warning displayed	PASS
TC06	All correct answers	100% score	PASS
TC07	All wrong answers	0% score	PASS
TC08	Quiz completed	Final result displayed	PASS
TC09	Percentage >= 50	PASS displayed	PASS
TC10	Percentage < 50	FAIL displayed	PASS

11. Simulation Output
Example successful execution:

ONLINE QUIZ APPLICATION

Name: Rahul

Question 1 of 5
What does HTML stand for?
Selected Answer: Hyper Text Markup Language
Result: Correct

Question 2 of 5
Which language is used to style web pages?
Selected Answer: CSS
Result: Correct

Question 3 of 5
Which language is mainly used to make web pages interactive?
Selected Answer: JavaScript
Result: Correct

Question 4 of 5
Which symbol is used for an ID selector in CSS?
Selected Answer: #
Result: Correct

Question 5 of 5
Which keyword declares a variable in JavaScript?
Selected Answer: let
Result: Correct

--------------------------------
FINAL RESULT
--------------------------------

Name       : Rahul
Score      : 5 / 5
Percentage : 100%
Status     : PASS

--------------------------------

12. Advantages
Simple and easy to use.
Fast response.
Automatic result calculation.
No manual evaluation is required.
Can be hosted using GitHub Pages.
Easy to modify and add questions.
13. Limitations
Questions are stored in JavaScript.
No database is used.
No user authentication.
Results are not permanently stored.
Only multiple-choice questions are supported.
14. Future Enhancements
The project can be improved by adding:

User login and registration.
Database integration.
Admin panel.
Random question generation.
Timer for each question.
Leaderboard.
Result history.
Different quiz categories.
Difficulty levels.
Certificate generation.
15. Conclusion
The Online Quiz Application successfully demonstrates how HTML, CSS, and JavaScript can be used to develop an interactive web-based quiz system. The application accepts user input, displays questions, evaluates answers, calculates the score, and produces the final result automatically.

This project provides a basic foundation that can be expanded into a complete online examination system.

16. Author
Student Project – Online Quiz Application

17. License
This project is created for educational purposes.

