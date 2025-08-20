3D Rubik's Cube Simulator (Offline Version)
This is an interactive 3D Rubik's Cube simulator built with HTML, CSS, and JavaScript. It runs entirely in your web browser and can be used completely offline.

Features
Interactive 3D Cube: A fully rendered 3D Rubik's Cube that you can view from any angle.

Intuitive Controls:

Rotate View: Click and drag the cube with your mouse (or swipe on a touch screen) to rotate the entire cube and view it from different sides.

Manual Moves: Use the on-screen buttons (U, D, L, R, F, B, etc.) to perform standard cube rotations.

Scramble & Reset:

Random Scramble: Instantly scramble the cube with a random 25-move sequence.

Reset Cube: Return the cube to its solved state at any time.

Offline Functionality: The application is designed to run without an internet connection once the necessary files are downloaded.

Responsive Design: The layout adapts to different screen sizes, making it usable on both desktop and mobile devices.

Setup for Offline Use
To run this project on your local machine without an internet connection, follow these two steps:

Save the HTML file:

Copy the code from the rubiks_cube_solver artifact.

Save it in a new file on your computer named index.html.

Download the three.js library:

Click this link to open the library file: https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js

Right-click on the page and select "Save As...".

Save the file with the name three.min.js in the exact same folder where you saved index.html.

Your folder structure should look like this:

/your-project-folder
|-- index.html
|-- three.min.js

How to Run
Simply open the index.html file in your web browser (like Chrome, Firefox, or Edge). The 3D Rubik's Cube simulator will load and be ready to use.

Technology Used
HTML: Structures the application layout.

CSS: Provides the styling for the user interface, including the dark theme and responsive layout.

JavaScript: Powers all the application logic, including cube creation, move execution, and user interactions.

Three.js: A powerful JavaScript library used for creating and displaying the 3D graphics in the browser.