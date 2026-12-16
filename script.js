// Quiz Master - Main JavaScript File

// Quiz data - In a real application, this would come from a backend API
const quizData = {
    html: {
        easy: [
            {
                id: 1,
                question: "What does HTML stand for?",
                options: [
                    "Hyper Text Markup Language",
                    "High Tech Modern Language",
                    "Hyper Transfer Markup Language",
                    "Home Tool Markup Language"
                ],
                correct: 1,
                explanation: "HTML stands for Hyper Text Markup Language, which is the standard markup language for documents designed to be displayed in a web browser."
            },
            {
                id: 2,
                question: "Which HTML element is used for the largest heading?",
                options: [
                    "<h6>",
                    "<heading>",
                    "<h1>",
                    "<head>"
                ],
                correct: 3,
                explanation: "The <h1> element is used for the most important heading (largest), while <h6> is used for the least important heading (smallest)."
            },
            {
                id: 3,
                question: "What is the correct HTML element for inserting a line break?",
                options: [
                    "<break>",
                    "<lb>",
                    "<br>",
                    "<line>"
                ],
                correct: 3,
                explanation: "The <br> tag inserts a single line break. It is an empty tag which means it has no end tag."
            },
            {
                id: 4,
                question: "Which character is used to indicate an end tag?",
                options: [
                    "<",
                    ">",
                    "/",
                    "*"
                ],
                correct: 3,
                explanation: "The slash character (/) is used to indicate an end tag in HTML. For example: </p> closes a paragraph element."
            },
            {
                id: 5,
                question: "Which HTML attribute specifies an alternate text for an image, if the image cannot be displayed?",
                options: [
                    "title",
                    "src",
                    "alt",
                    "href"
                ],
                correct: 3,
                explanation: "The alt attribute provides alternative information for an image if a user cannot view it (because of slow connection, an error in the src attribute, or if the user uses a screen reader)."
            },
            {
                id: 6,
                question: "In HTML, which attribute is used to specify that an input field must be filled out?",
                options: [
                    "placeholder",
                    "required",
                    "validate",
                    "formvalidate"
                ],
                correct: 2,
                explanation: "The required attribute is a boolean attribute that specifies that an input field must be filled out before submitting the form."
            },
            {
                id: 7,
                question: "Which HTML element is used to specify a footer for a document or section?",
                options: [
                    "<footer>",
                    "<bottom>",
                    "<section>",
                    "<div>"
                ],
                correct: 1,
                explanation: "The <footer> element defines a footer for a document or section. It typically contains authorship information, copyright data, contact information, etc."
            },
            {
                id: 8,
                question: "What is the correct HTML for creating a hyperlink?",
                options: [
                    "<a>https://www.example.com</a>",
                    "<a href='https://www.example.com'>Example</a>",
                    "<a url='https://www.example.com'>Example</a>",
                    "<link>https://www.example.com</link>"
                ],
                correct: 2,
                explanation: "The correct syntax for creating a hyperlink in HTML is <a href='url'>link text</a>."
            },
            {
                id: 9,
                question: "Which HTML element defines the title of a document?",
                options: [
                    "<meta>",
                    "<title>",
                    "<head>",
                    "<header>"
                ],
                correct: 2,
                explanation: "The <title> element defines the title of the document, shown in a browser's title bar or in the page's tab."
            },
            {
                id: 10,
                question: "Which HTML element is used to define important text?",
                options: [
                    "<b>",
                    "<strong>",
                    "<i>",
                    "<em>"
                ],
                correct: 2,
                explanation: "The <strong> element is used to define text with strong importance, typically displayed in bold. The <b> element is for bold text without extra importance."
            }
        ],
        medium: [
            {
                id: 1,
                question: "Which HTML5 element is used for navigation links?",
                options: [
                    "<nav>",
                    "<navigation>",
                    "<navigate>",
                    "<links>"
                ],
                correct: 1,
                explanation: "The <nav> element defines a set of navigation links. It is intended for major blocks of navigation links."
            },
            {
                id: 2,
                question: "What is the purpose of the HTML <canvas> element?",
                options: [
                    "To display database records",
                    "To create draggable elements",
                    "To draw graphics via JavaScript",
                    "To create responsive images"
                ],
                correct: 3,
                explanation: "The HTML <canvas> element is used to draw graphics, on the fly, via JavaScript. It can be used for drawing graphs, photo compositions, or animations."
            },
            {
                id: 3,
                question: "Which HTML attribute is used to define inline styles?",
                options: [
                    "class",
                    "styles",
                    "font",
                    "style"
                ],
                correct: 4,
                explanation: "The style attribute is used to add inline styles to an element, such as color, font, size, etc."
            },
            {
                id: 4,
                question: "Which input type defines a slider control?",
                options: [
                    "search",
                    "range",
                    "slider",
                    "controls"
                ],
                correct: 2,
                explanation: "The input type='range' defines a control for entering a number whose exact value is not important (like a slider control)."
            },
            {
                id: 5,
                question: "What does the <aside> element represent?",
                options: [
                    "Content aside from the page content",
                    "A sidebar for navigation",
                    "A footer for the article",
                    "A header for a section"
                ],
                correct: 1,
                explanation: "The <aside> element defines content that is tangentially related to the content around it, often presented as a sidebar."
            },
            {
                id: 6,
                question: "Which method is used to get an HTML element by its ID?",
                options: [
                    "getElementById()",
                    "getElement()",
                    "getElementsById()",
                    "querySelector()"
                ],
                correct: 1,
                explanation: "The getElementById() method returns the element that has the ID attribute with the specified value."
            },
            {
                id: 7,
                question: "Which HTML tag is used to define an internal style sheet?",
                options: [
                    "<css>",
                    "<style>",
                    "<script>",
                    "<stylesheet>"
                ],
                correct: 2,
                explanation: "The <style> tag is used to define style information (CSS) for an HTML document."
            },
            {
                id: 8,
                question: "Which HTML element is used to define a description list?",
                options: [
                    "<list>",
                    "<dl>",
                    "<ul>",
                    "<ol>"
                ],
                correct: 2,
                explanation: "The <dl> tag defines a description list, <dt> defines terms/names, and <dd> describes each term/name."
            },
            {
                id: 9,
                question: "What is the correct HTML for making a checkbox?",
                options: [
                    "<input type='check'>",
                    "<checkbox>",
                    "<input type='checkbox'>",
                    "<check>"
                ],
                correct: 3,
                explanation: "The correct HTML for making a checkbox is <input type='checkbox'>."
            },
            {
                id: 10,
                question: "Which attribute is used to provide a unique name for an HTML element?",
                options: [
                    "class",
                    "id",
                    "type",
                    "element"
                ],
                correct: 2,
                explanation: "The id attribute specifies a unique id for an HTML element. The value must be unique within the HTML document."
            }
        ],
        hard: [
            {
                id: 1,
                question: "Which HTML5 API allows web applications to store data locally in the user's browser?",
                options: [
                    "Web SQL Database",
                    "IndexedDB",
                    "Web Storage",
                    "All of the above"
                ],
                correct: 4,
                explanation: "HTML5 provides several APIs for client-side storage: Web Storage (localStorage and sessionStorage), IndexedDB, and Web SQL Database (though deprecated)."
            },
            {
                id: 2,
                question: "What is the purpose of the HTML5 <datalist> element?",
                options: [
                    "To create a list of data for scripts",
                    "To provide an 'autocomplete' feature on input elements",
                    "To store data for use in JavaScript",
                    "To define a list of key-value pairs"
                ],
                correct: 2,
                explanation: "The <datalist> element specifies a list of pre-defined options for an <input> element, providing an 'autocomplete' feature."
            },
            {
                id: 3,
                question: "Which HTML5 attribute is used for form validation without JavaScript?",
                options: [
                    "validate",
                    "required",
                    "pattern",
                    "Both required and pattern"
                ],
                correct: 4,
                explanation: "HTML5 introduced several form validation attributes including 'required' (field must be filled) and 'pattern' (value must match a regex pattern)."
            },
            {
                id: 4,
                question: "What is the purpose of the HTML5 <template> element?",
                options: [
                    "To define reusable HTML content that is not rendered on page load",
                    "To create a template for CSS styles",
                    "To store JavaScript templates",
                    "To define the structure of a webpage"
                ],
                correct: 1,
                explanation: "The <template> element holds HTML content that is not to be rendered immediately when a page is loaded but may be instantiated subsequently during runtime using JavaScript."
            },
            {
                id: 5,
                question: "Which HTML element is used for the output of a calculation?",
                options: [
                    "<calc>",
                    "<result>",
                    "<output>",
                    "<math>"
                ],
                correct: 3,
                explanation: "The <output> element represents the result of a calculation (like one performed by a script)."
            },
            {
                id: 6,
                question: "What is the purpose of the 'defer' attribute in the <script> tag?",
                options: [
                    "To delay script execution until the parser has finished",
                    "To make the script execute asynchronously",
                    "To prevent the script from executing",
                    "To defer script loading to a later time"
                ],
                correct: 1,
                explanation: "The 'defer' attribute specifies that the script should be executed after the document has been parsed, but before firing DOMContentLoaded."
            },
            {
                id: 7,
                question: "Which HTML5 element represents a group of media content, and its caption?",
                options: [
                    "<media>",
                    "<figure>",
                    "<caption>",
                    "<group>"
                ],
                correct: 2,
                explanation: "The <figure> element represents self-contained content, like illustrations, diagrams, photos, code listings, etc., with an optional caption using <figcaption>."
            },
            {
                id: 8,
                question: "What is the purpose of the 'contenteditable' attribute in HTML5?",
                options: [
                    "To make content copyable",
                    "To specify whether the content of an element is editable or not",
                    "To define the content type of an element",
                    "To make elements draggable"
                ],
                correct: 2,
                explanation: "The 'contenteditable' attribute specifies whether the content of an element is editable or not. When true, the element becomes editable."
            },
            {
                id: 9,
                question: "Which HTML5 element is used to define marked/highlighted text?",
                options: [
                    "<highlight>",
                    "<mark>",
                    "<strong>",
                    "<em>"
                ],
                correct: 2,
                explanation: "The <mark> element represents text which is marked or highlighted for reference purposes, due to its relevance in another context."
            },
            {
                id: 10,
                question: "What is the purpose of the HTML5 'sandbox' attribute for iframes?",
                options: [
                    "To run the iframe content in a restricted environment",
                    "To create a sandbox for games",
                    "To isolate CSS styles",
                    "To prevent JavaScript execution"
                ],
                correct: 1,
                explanation: "The 'sandbox' attribute enables an extra set of restrictions for the content in the iframe, providing security by restricting what the iframe content can do."
            }
        ]
    },
    css: {
        easy: [
            {
                id: 1,
                question: "What does CSS stand for?",
                options: [
                    "Creative Style Sheets",
                    "Cascading Style Sheets",
                    "Computer Style Sheets",
                    "Colorful Style Sheets"
                ],
                correct: 2,
                explanation: "CSS stands for Cascading Style Sheets, which is a style sheet language used for describing the presentation of a document written in HTML."
            },
            {
                id: 2,
                question: "Which HTML attribute is used to define inline styles?",
                options: [
                    "styles",
                    "style",
                    "class",
                    "font"
                ],
                correct: 2,
                explanation: "The style attribute is used to add inline styles to an HTML element."
            },
            {
                id: 3,
                question: "Which property is used to change the background color?",
                options: [
                    "color",
                    "bgcolor",
                    "background-color",
                    "bg-color"
                ],
                correct: 3,
                explanation: "The background-color property sets the background color of an element."
            },
            {
                id: 4,
                question: "How do you select an element with id 'demo'?",
                options: [
                    ".demo",
                    "#demo",
                    "*demo",
                    "demo"
                ],
                correct: 2,
                explanation: "To select an element with a specific id, write a hash (#) character, followed by the id of the element."
            },
            {
                id: 5,
                question: "Which property is used to change the font of an element?",
                options: [
                    "font-style",
                    "font-weight",
                    "font-family",
                    "text-style"
                ],
                correct: 3,
                explanation: "The font-family property specifies the font for an element."
            },
            {
                id: 6,
                question: "How do you make each word in a text start with a capital letter?",
                options: [
                    "text-transform: capitalize",
                    "text-transform: uppercase",
                    "text-style: capital",
                    "font-variant: small-caps"
                ],
                correct: 1,
                explanation: "The text-transform: capitalize property transforms the first character of each word to uppercase."
            },
            {
                id: 7,
                question: "Which property is used to change the left margin of an element?",
                options: [
                    "padding-left",
                    "margin-left",
                    "indent",
                    "space-left"
                ],
                correct: 2,
                explanation: "The margin-left property sets the left margin of an element."
            },
            {
                id: 8,
                question: "How do you display hyperlinks without an underline?",
                options: [
                    "a {text-decoration: no-underline;}",
                    "a {underline: none;}",
                    "a {decoration: no-underline;}",
                    "a {text-decoration: none;}"
                ],
                correct: 4,
                explanation: "The text-decoration: none; property is used to remove the underline from links."
            },
            {
                id: 9,
                question: "Which property controls the text size?",
                options: [
                    "font-style",
                    "text-size",
                    "font-size",
                    "text-style"
                ],
                correct: 3,
                explanation: "The font-size property sets the size of the font."
            },
            {
                id: 10,
                question: "What is the default value of the 'position' property?",
                options: [
                    "relative",
                    "fixed",
                    "absolute",
                    "static"
                ],
                correct: 4,
                explanation: "The default value of the position property is static, meaning the element is positioned according to the normal flow of the document."
            }
        ],
        medium: [
            {
                id: 1,
                question: "Which CSS property is used to create space between the element's border and inner content?",
                options: [
                    "margin",
                    "padding",
                    "spacing",
                    "border-spacing"
                ],
                correct: 2,
                explanation: "The padding property creates space between the element's border and its inner content."
            },
            {
                id: 2,
                question: "What is the CSS Box Model composed of?",
                options: [
                    "Content, Padding, Border, Margin",
                    "Content, Border, Margin, Outline",
                    "Content, Padding, Outline, Margin",
                    "Content, Border, Outline, Margin"
                ],
                correct: 1,
                explanation: "The CSS Box Model consists of: Content, Padding, Border, and Margin."
            },
            {
                id: 3,
                question: "Which CSS property controls the order of flex items?",
                options: [
                    "order",
                    "flex-order",
                    "item-order",
                    "flex-sequence"
                ],
                correct: 1,
                explanation: "The order property specifies the order of a flexible item relative to the rest of the flex items inside the same container."
            },
            {
                id: 4,
                question: "What does the 'z-index' property control?",
                options: [
                    "Vertical alignment",
                    "Stack order of elements",
                    "Horizontal positioning",
                    "Element rotation"
                ],
                correct: 2,
                explanation: "The z-index property specifies the stack order of an element. An element with greater stack order is always in front of an element with a lower stack order."
            },
            {
                id: 5,
                question: "Which CSS pseudo-class is used to select elements when you mouse over them?",
                options: [
                    ":active",
                    ":hover",
                    ":mouseover",
                    ":focus"
                ],
                correct: 2,
                explanation: "The :hover pseudo-class selects elements when you mouse over them."
            },
            {
                id: 6,
                question: "What is the purpose of CSS media queries?",
                options: [
                    "To apply styles based on device characteristics",
                    "To query CSS properties",
                    "To create animations",
                    "To import external stylesheets"
                ],
                correct: 1,
                explanation: "Media queries allow you to apply CSS styles depending on a device's media type, screen dimensions, orientation, and other characteristics."
            },
            {
                id: 7,
                question: "Which CSS property is used to create rounded corners?",
                options: [
                    "border-round",
                    "corner-radius",
                    "border-radius",
                    "rounded-corner"
                ],
                correct: 3,
                explanation: "The border-radius property is used to add rounded corners to elements."
            },
            {
                id: 8,
                question: "What does 'em' unit represent in CSS?",
                options: [
                    "Element measurement",
                    "Equal to the current font size",
                    "External measurement",
                    "Element margin"
                ],
                correct: 2,
                explanation: "The 'em' unit is relative to the font-size of the element (2em means 2 times the size of the current font)."
            },
            {
                id: 9,
                question: "Which property is used to change the cursor type?",
                options: [
                    "mouse-pointer",
                    "cursor",
                    "pointer",
                    "mouse-cursor"
                ],
                correct: 2,
                explanation: "The cursor property specifies the type of cursor to be displayed when pointing at an element."
            },
            {
                id: 10,
                question: "What is the purpose of the CSS 'calc()' function?",
                options: [
                    "To calculate mathematical expressions",
                    "To calculate colors",
                    "To calculate animations",
                    "To calculate font sizes"
                ],
                correct: 1,
                explanation: "The calc() function performs a calculation to be used as the property value, e.g., width: calc(100% - 80px);"
            }
        ],
        hard: [
            {
                id: 1,
                question: "Which CSS property allows you to change the stacking context of an element?",
                options: [
                    "stack-context",
                    "z-index",
                    "position",
                    "Both z-index and position"
                ],
                correct: 4,
                explanation: "The stacking context is created when an element is positioned (relative, absolute, fixed, or sticky) and has a z-index value other than 'auto'."
            },
            {
                id: 2,
                question: "What is the difference between 'em' and 'rem' units in CSS?",
                options: [
                    "'em' is relative to parent element, 'rem' is relative to root element",
                    "'em' is for width, 'rem' is for height",
                    "'em' is for margin, 'rem' is for padding",
                    "There is no difference"
                ],
                correct: 1,
                explanation: "'em' is relative to the font-size of its direct or nearest parent, while 'rem' is relative to the root (html) element's font-size."
            },
            {
                id: 3,
                question: "What does the 'will-change' CSS property do?",
                options: [
                    "Predicts element changes for optimization",
                    "Forces an element to change",
                    "Animates property changes",
                    "Detects CSS changes"
                ],
                correct: 1,
                explanation: "The will-change property provides a way to hint to browsers about what kinds of changes will be made to an element, so it can set up optimizations before they're needed."
            },
            {
                id: 4,
                question: "Which CSS Grid property defines the size of the gutters between rows and columns?",
                options: [
                    "grid-spacing",
                    "grid-gap",
                    "grid-margin",
                    "grid-padding"
                ],
                correct: 2,
                explanation: "The grid-gap property is a shorthand property for grid-row-gap and grid-column-gap, defining the size of the gutters between rows/columns."
            },
            {
                id: 5,
                question: "What is the purpose of CSS Custom Properties (CSS Variables)?",
                options: [
                    "To store values for reuse throughout a document",
                    "To create custom HTML elements",
                    "To define custom CSS properties",
                    "To override browser defaults"
                ],
                correct: 1,
                explanation: "CSS Custom Properties (often called CSS Variables) allow you to store values in named variables that can be reused throughout the document."
            },
            {
                id: 6,
                question: "Which pseudo-element is used to style the first letter of a text?",
                options: [
                    "::first-letter",
                    "::first-character",
                    ":first-letter",
                    ":first-character"
                ],
                correct: 1,
                explanation: "The ::first-letter pseudo-element is used to add a special style to the first letter of a text."
            },
            {
                id: 7,
                question: "What does the 'backface-visibility' property control?",
                options: [
                    "Whether the back face of an element is visible when turned towards the user",
                    "Background image visibility",
                    "Visibility of elements behind the current element",
                    "Backface of 3D transformed elements"
                ],
                correct: 1,
                explanation: "The backface-visibility property defines whether the back face of an element should be visible when facing the user."
            },
            {
                id: 8,
                question: "Which property is used in CSS to create smooth transitions?",
                options: [
                    "transition",
                    "transform",
                    "animation",
                    "smooth"
                ],
                correct: 1,
                explanation: "The transition property is a shorthand property for transition-property, transition-duration, transition-timing-function, and transition-delay."
            },
            {
                id: 9,
                question: "What is the purpose of the CSS 'contain' property?",
                options: [
                    "To indicate that an element and its contents are independent from the rest of the document",
                    "To contain overflowing content",
                    "To include external content",
                    "To define container queries"
                ],
                correct: 1,
                explanation: "The contain property allows an author to indicate that an element and its contents are, as much as possible, independent of the rest of the document tree."
            },
            {
                id: 10,
                question: "Which CSS feature allows creating animations without JavaScript?",
                options: [
                    "CSS Transforms",
                    "CSS Animations",
                    "CSS Transitions",
                    "All of the above"
                ],
                correct: 4,
                explanation: "CSS provides Transforms, Transitions, and Animations for creating motion and animations without JavaScript."
            }
        ]
    },
    js: {
        easy: [
            {
                id: 1,
                question: "Inside which HTML element do we put the JavaScript?",
                options: [
                    "<javascript>",
                    "<js>",
                    "<script>",
                    "<scripting>"
                ],
                correct: 3,
                explanation: "JavaScript code is placed inside the <script> element in HTML."
            },
            {
                id: 2,
                question: "What is the correct syntax for referring to an external script called 'script.js'?",
                options: [
                    "<script href='script.js'>",
                    "<script name='script.js'>",
                    "<script src='script.js'>",
                    "<script file='script.js'>"
                ],
                correct: 3,
                explanation: "The src attribute specifies the URL of an external script file."
            },
            {
                id: 3,
                question: "How do you write 'Hello World' in an alert box?",
                options: [
                    "alertBox('Hello World');",
                    "msg('Hello World');",
                    "alert('Hello World');",
                    "msgBox('Hello World');"
                ],
                correct: 3,
                explanation: "The alert() method displays an alert box with a specified message and an OK button."
            },
            {
                id: 4,
                question: "How do you create a function in JavaScript?",
                options: [
                    "function myFunction()",
                    "function = myFunction()",
                    "function:myFunction()",
                    "create myFunction()"
                ],
                correct: 1,
                explanation: "Functions in JavaScript are defined with the function keyword followed by a name and parentheses."
            },
            {
                id: 5,
                question: "How do you call a function named 'myFunction'?",
                options: [
                    "call myFunction()",
                    "myFunction()",
                    "call function myFunction()",
                    "execute myFunction()"
                ],
                correct: 2,
                explanation: "Functions are called by using the function name followed by parentheses."
            },
            {
                id: 6,
                question: "How to write an IF statement in JavaScript?",
                options: [
                    "if i = 5 then",
                    "if i == 5 then",
                    "if (i == 5)",
                    "if i = 5"
                ],
                correct: 3,
                explanation: "In JavaScript, the if statement is written as if (condition) { code to be executed }."
            },
            {
                id: 7,
                question: "How does a WHILE loop start?",
                options: [
                    "while i = 1 to 10",
                    "while (i <= 10; i++)",
                    "while (i <= 10)",
                    "while i <= 10"
                ],
                correct: 3,
                explanation: "The while loop starts with the while keyword followed by a condition in parentheses."
            },
            {
                id: 8,
                question: "How can you add a comment in JavaScript?",
                options: [
                    "'This is a comment",
                    "//This is a comment",
                    "<!--This is a comment-->",
                    "/* This is a comment */"
                ],
                correct: 2,
                explanation: "Single-line comments start with //. Multi-line comments start with /* and end with */."
            },
            {
                id: 9,
                question: "What is the correct way to write a JavaScript array?",
                options: [
                    "var colors = 'red', 'green', 'blue'",
                    "var colors = ['red', 'green', 'blue']",
                    "var colors = (1:'red', 2:'green', 3:'blue')",
                    "var colors = 1 = ('red'), 2 = ('green'), 3 = ('blue')"
                ],
                correct: 2,
                explanation: "Arrays in JavaScript are written with square brackets and items separated by commas."
            },
            {
                id: 10,
                question: "Which operator is used to assign a value to a variable?",
                options: [
                    "*",
                    "-",
                    "=",
                    "x"
                ],
                correct: 3,
                explanation: "The = operator is used to assign values to JavaScript variables."
            }
        ],
        medium: [
            {
                id: 1,
                question: "What will be the output of: console.log(typeof NaN)?",
                options: [
                    "NaN",
                    "undefined",
                    "number",
                    "string"
                ],
                correct: 3,
                explanation: "NaN is a special value of type Number in JavaScript, representing 'Not-a-Number'."
            },
            {
                id: 2,
                question: "What is hoisting in JavaScript?",
                options: [
                    "Moving variables and functions to the top of their scope",
                    "A way to lift HTML elements",
                    "A method to increase performance",
                    "A type of variable declaration"
                ],
                correct: 1,
                explanation: "Hoisting is JavaScript's default behavior of moving declarations to the top of their containing scope during compilation."
            },
            {
                id: 3,
                question: "What is the difference between == and === in JavaScript?",
                options: [
                    "== compares values, === compares values and types",
                    "== compares types, === compares values",
                    "There is no difference",
                    "== is for strings, === is for numbers"
                ],
                correct: 1,
                explanation: "== compares values after type coercion, while === compares both values and types without coercion."
            },
            {
                id: 4,
                question: "What is a closure in JavaScript?",
                options: [
                    "A function that has access to its outer function's scope",
                    "A way to close browser windows",
                    "A method to end loops",
                    "A type of JavaScript variable"
                ],
                correct: 1,
                explanation: "A closure is a function that has access to its own scope, the outer function's scope, and the global scope."
            },
            {
                id: 5,
                question: "What does the 'this' keyword refer to in JavaScript?",
                options: [
                    "The function itself",
                    "The global object",
                    "The object that the function belongs to",
                    "It depends on how the function is called"
                ],
                correct: 4,
                explanation: "The value of 'this' depends on how a function is called (runtime binding)."
            },
            {
                id: 6,
                question: "What is an IIFE in JavaScript?",
                options: [
                    "Immediately Invoked Function Expression",
                    "Internal Interface Function Execution",
                    "Inline Invoked Function Element",
                    "Immediate Interface Function Element"
                ],
                correct: 1,
                explanation: "An IIFE (Immediately Invoked Function Expression) is a function that runs as soon as it is defined."
            },
            {
                id: 7,
                question: "What does the 'use strict' directive do?",
                options: [
                    "Enables strict mode which catches common coding errors",
                    "Strictly types variables",
                    "Forces JavaScript to run faster",
                    "Prevents the use of certain features"
                ],
                correct: 1,
                explanation: "'use strict' enables strict mode which helps catch common coding errors and 'unsafe' actions."
            },
            {
                id: 8,
                question: "What is the purpose of the 'bind()' method?",
                options: [
                    "To bind events to elements",
                    "To create a new function with a specified 'this' value",
                    "To bind variables together",
                    "To bind HTML elements"
                ],
                correct: 2,
                explanation: "The bind() method creates a new function that, when called, has its 'this' keyword set to the provided value."
            },
            {
                id: 9,
                question: "What is event delegation in JavaScript?",
                options: [
                    "Delegating events to child elements",
                    "Attaching a single event listener to a parent element",
                    "Delegating events to the browser",
                    "Creating custom events"
                ],
                correct: 2,
                explanation: "Event delegation involves attaching a single event listener to a parent element to handle events from its child elements."
            },
            {
                id: 10,
                question: "What are JavaScript promises used for?",
                options: [
                    "To handle asynchronous operations",
                    "To make JavaScript promises",
                    "To create synchronous code",
                    "To promise variable values"
                ],
                correct: 1,
                explanation: "Promises are used to handle asynchronous operations in JavaScript, representing a value that may be available now, in the future, or never."
            }
        ],
        hard: [
            {
                id: 1,
                question: "What is the difference between 'let', 'const', and 'var'?",
                options: [
                    "'var' is function-scoped, 'let' and 'const' are block-scoped",
                    "'let' and 'const' are hoisted but not initialized",
                    "'const' cannot be reassigned",
                    "All of the above"
                ],
                correct: 4,
                explanation: "'var' is function-scoped and hoisted; 'let' and 'const' are block-scoped, hoisted but not initialized; 'const' cannot be reassigned."
            },
            {
                id: 2,
                question: "What is the event loop in JavaScript?",
                options: [
                    "A loop that handles events",
                    "The mechanism that handles asynchronous callbacks",
                    "A loop for event listeners",
                    "A browser rendering feature"
                ],
                correct: 2,
                explanation: "The event loop is a programming construct that waits for and dispatches events or messages, allowing JavaScript to perform non-blocking operations."
            },
            {
                id: 3,
                question: "What are JavaScript generators?",
                options: [
                    "Functions that can be paused and resumed",
                    "Functions that generate values",
                    "Functions that create other functions",
                    "Functions that generate HTML"
                ],
                correct: 1,
                explanation: "Generators are functions that can be exited and later re-entered, with their context saved across re-entrances."
            },
            {
                id: 4,
                question: "What is the purpose of the Symbol data type in ES6?",
                options: [
                    "To create unique identifiers",
                    "To represent currency values",
                    "To create special characters",
                    "To symbolize variables"
                ],
                correct: 1,
                explanation: "Symbols are unique and immutable primitive values that can be used as property keys for objects."
            },
            {
                id: 5,
                question: "What is memoization in JavaScript?",
                options: [
                    "Optimization technique that stores results of expensive function calls",
                    "A memory management technique",
                    "A method to memoize variable names",
                    "A way to remember user data"
                ],
                correct: 1,
                explanation: "Memoization is an optimization technique that stores the results of expensive function calls and returns the cached result when the same inputs occur again."
            },
            {
                id: 6,
                question: "What are JavaScript decorators?",
                options: [
                    "Functions that modify the behavior of other functions or classes",
                    "HTML decoration functions",
                    "CSS styling functions",
                    "Functions that decorate the DOM"
                ],
                correct: 1,
                explanation: "Decorators are a proposal for extending JavaScript classes and methods at design time, currently in stage 2 of the TC39 process."
            },
            {
                id: 7,
                question: "What is the difference between 'null' and 'undefined'?",
                options: [
                    "'undefined' means a variable has been declared but not assigned, 'null' is an assignment value",
                    "'null' is an object, 'undefined' is a type",
                    "Both represent absence of value",
                    "All of the above"
                ],
                correct: 4,
                explanation: "'undefined' means a variable has been declared but not assigned; 'null' is an assignment value representing no value; 'null' is an object, 'undefined' is a type; both represent absence of value."
            },
            {
                id: 8,
                question: "What is the Temporal Dead Zone in JavaScript?",
                options: [
                    "The time between variable hoisting and initialization",
                    "A browser rendering dead zone",
                    "A time when JavaScript stops executing",
                    "A security feature in browsers"
                ],
                correct: 1,
                explanation: "The Temporal Dead Zone is the time between the hoisting of a variable (let/const) and its initialization, where accessing it results in a ReferenceError."
            },
            {
                id: 9,
                question: "What are JavaScript Proxies?",
                options: [
                    "Objects that wrap other objects to intercept operations",
                    "Server proxies for API calls",
                    "Proxy functions for event handling",
                    "Objects that proxy DOM elements"
                ],
                correct: 1,
                explanation: "Proxies are objects that wrap other objects and can intercept and redefine fundamental operations for the target object."
            },
            {
                id: 10,
                question: "What is the purpose of Web Workers in JavaScript?",
                options: [
                    "To run scripts in background threads",
                    "To handle HTTP workers",
                    "To create worker functions",
                    "To manage DOM workers"
                ],
                correct: 1,
                explanation: "Web Workers allow scripts to run in background threads, separate from the main execution thread, preventing UI blocking."
            }
        ]
    },
    react: {
        easy: [
            {
                id: 1,
                question: "What is React?",
                options: [
                    "A JavaScript library for building user interfaces",
                    "A programming language",
                    "A database management system",
                    "A server-side framework"
                ],
                correct: 1,
                explanation: "React is a JavaScript library for building user interfaces, maintained by Facebook and a community of developers."
            },
            {
                id: 2,
                question: "What is JSX?",
                options: [
                    "A syntax extension for JavaScript",
                    "A template language",
                    "A type of JavaScript file",
                    "A React component"
                ],
                correct: 1,
                explanation: "JSX is a syntax extension for JavaScript that looks similar to XML or HTML, used with React to describe what the UI should look like."
            },
            {
                id: 3,
                question: "What is a React component?",
                options: [
                    "A JavaScript function or class that returns React elements",
                    "A HTML element",
                    "A CSS style component",
                    "A JavaScript module"
                ],
                correct: 1,
                explanation: "A React component is a JavaScript function or class that optionally accepts inputs (props) and returns React elements describing what should appear on the screen."
            },
            {
                id: 4,
                question: "How do you create a React component?",
                options: [
                    "React.createComponent()",
                    "React.component()",
                    "Using a function or class",
                    "React.makeComponent()"
                ],
                correct: 3,
                explanation: "Components can be created as JavaScript functions (function components) or ES6 classes (class components)."
            },
            {
                id: 5,
                question: "What are props in React?",
                options: [
                    "Properties passed to components",
                    "Internal state of components",
                    "React methods",
                    "HTML attributes"
                ],
                correct: 1,
                explanation: "Props (short for properties) are read-only inputs to a React component, passed from parent to child components."
            },
            {
                id: 6,
                question: "What is state in React?",
                options: [
                    "Data that changes over time in a component",
                    "Props that are mutable",
                    "External data storage",
                    "Global application data"
                ],
                correct: 1,
                explanation: "State is data that changes over time in a React component, managed within the component itself (unlike props which are passed in)."
            },
            {
                id: 7,
                question: "How do you update state in a React component?",
                options: [
                    "this.state.property = value",
                    "this.setState()",
                    "this.updateState()",
                    "state.update()"
                ],
                correct: 2,
                explanation: "State should be updated using the setState() method in class components or the state setter function in function components with hooks."
            },
            {
                id: 8,
                question: "What is the purpose of keys in React lists?",
                options: [
                    "To identify which items have changed",
                    "To sort list items",
                    "To encrypt list data",
                    "To style list items"
                ],
                correct: 1,
                explanation: "Keys help React identify which items have changed, are added, or are removed, and should be given to elements inside an array."
            },
            {
                id: 9,
                question: "What does the ReactDOM.render() method do?",
                options: [
                    "Renders a React element into the DOM",
                    "Creates a React component",
                    "Updates React state",
                    "Handles React events"
                ],
                correct: 1,
                explanation: "ReactDOM.render() renders a React element into the DOM in the specified container and returns a reference to the component."
            },
            {
                id: 10,
                question: "What is a React fragment?",
                options: [
                    "A way to group multiple elements without adding extra nodes to the DOM",
                    "A broken component",
                    "A piece of JSX",
                    "A React error"
                ],
                correct: 1,
                explanation: "React Fragments let you group a list of children without adding extra nodes to the DOM, using <>...</> or <React.Fragment>...</React.Fragment>."
            }
        ],
        medium: [
            {
                id: 1,
                question: "What are React Hooks?",
                options: [
                    "Functions that let you use state and other React features without writing a class",
                    "Functions that hook into the DOM",
                    "Event handlers in React",
                    "Lifecycle methods in React"
                ],
                correct: 1,
                explanation: "Hooks are functions that let you 'hook into' React state and lifecycle features from function components."
            },
            {
                id: 2,
                question: "What is the useState Hook used for?",
                options: [
                    "To add state to function components",
                    "To create side effects",
                    "To manage context",
                    "To handle events"
                ],
                correct: 1,
                explanation: "The useState Hook allows you to add React state to function components."
            },
            {
                id: 3,
                question: "What is the useEffect Hook used for?",
                options: [
                    "To perform side effects in function components",
                    "To update state",
                    "To create refs",
                    "To handle forms"
                ],
                correct: 1,
                explanation: "The useEffect Hook lets you perform side effects in function components, similar to lifecycle methods in class components."
            },
            {
                id: 4,
                question: "What is the purpose of the useContext Hook?",
                options: [
                    "To subscribe to React context without nesting",
                    "To create context",
                    "To use JavaScript context",
                    "To handle user context"
                ],
                correct: 1,
                explanation: "useContext accepts a context object and returns the current context value for that context."
            },
            {
                id: 5,
                question: "What is React Context?",
                options: [
                    "A way to pass data through the component tree without prop drilling",
                    "A React component",
                    "A state management library",
                    "A hook for context"
                ],
                correct: 1,
                explanation: "Context provides a way to pass data through the component tree without having to pass props down manually at every level."
            },
            {
                id: 6,
                question: "What is the virtual DOM in React?",
                options: [
                    "A lightweight copy of the real DOM",
                    "A fake DOM for testing",
                    "A browser feature",
                    "A React component"
                ],
                correct: 1,
                explanation: "The virtual DOM is a lightweight copy of the real DOM that React uses to optimize updates by comparing it with the real DOM."
            },
            {
                id: 7,
                question: "What is the purpose of the useRef Hook?",
                options: [
                    "To create mutable references that persist across renders",
                    "To reference components",
                    "To create refs for the DOM",
                    "All of the above"
                ],
                correct: 4,
                explanation: "useRef returns a mutable ref object whose .current property is initialized to the passed argument, useful for accessing DOM elements or storing mutable values."
            },
            {
                id: 8,
                question: "What are Higher-Order Components (HOC) in React?",
                options: [
                    "Functions that take a component and return a new component",
                    "Components that are higher in the tree",
                    "Components with higher state",
                    "Advanced React components"
                ],
                correct: 1,
                explanation: "A higher-order component is a function that takes a component and returns a new component with additional props or behavior."
            },
            {
                id: 9,
                question: "What is the purpose of React.memo()?",
                options: [
                    "To memoize a component and prevent unnecessary re-renders",
                    "To memorize component state",
                    "To create memoized functions",
                    "To memoize props"
                ],
                correct: 1,
                explanation: "React.memo() is a higher order component that memoizes the result, preventing unnecessary re-renders if the props haven't changed."
            },
            {
                id: 10,
                question: "What is prop drilling in React?",
                options: [
                    "Passing props through multiple levels of components",
                    "Drilling into prop objects",
                    "A React development tool",
                    "A prop validation technique"
                ],
                correct: 1,
                explanation: "Prop drilling refers to passing props through multiple levels of nested components, which can make code harder to maintain."
            }
        ],
        hard: [
            {
                id: 1,
                question: "What is the purpose of the useReducer Hook?",
                options: [
                    "To manage complex state logic",
                    "To reduce component size",
                    "To handle form submissions",
                    "To optimize performance"
                ],
                correct: 1,
                explanation: "useReducer is usually preferable to useState when you have complex state logic that involves multiple sub-values or when the next state depends on the previous one."
            },
            {
                id: 2,
                question: "What is React Suspense?",
                options: [
                    "A component that lets you 'wait' for something before rendering",
                    "A way to suspend components",
                    "A loading state component",
                    "A React error boundary"
                ],
                correct: 1,
                explanation: "Suspense lets your components 'wait' for something before they can render, such as data fetching."
            },
            {
                id: 3,
                question: "What are React Error Boundaries?",
                options: [
                    "Components that catch JavaScript errors in their child component tree",
                    "Boundaries for React components",
                    "Error handling in React hooks",
                    "React debugging tools"
                ],
                correct: 1,
                explanation: "Error boundaries are React components that catch JavaScript errors anywhere in their child component tree, log those errors, and display a fallback UI."
            },
            {
                id: 4,
                question: "What is the purpose of React Portals?",
                options: [
                    "To render children into a DOM node outside the parent component's hierarchy",
                    "To create portals between components",
                    "To transport props between components",
                    "To create modal dialogs"
                ],
                correct: 1,
                explanation: "Portals provide a way to render children into a DOM node that exists outside the DOM hierarchy of the parent component."
            },
            {
                id: 5,
                question: "What is React.lazy() used for?",
                options: [
                    "To lazily load components",
                    "To create lazy components",
                    "To optimize component loading",
                    "All of the above"
                ],
                correct: 4,
                explanation: "React.lazy() lets you render a dynamic import as a regular component, enabling code splitting and lazy loading."
            },
            {
                id: 6,
                question: "What is the purpose of the useCallback Hook?",
                options: [
                    "To memoize functions and prevent unnecessary re-creations",
                    "To handle callbacks",
                    "To create callback functions",
                    "To optimize event handlers"
                ],
                correct: 1,
                explanation: "useCallback returns a memoized callback function that only changes if one of the dependencies has changed."
            },
            {
                id: 7,
                question: "What is the purpose of the useMemo Hook?",
                options: [
                    "To memoize expensive calculations",
                    "To memorize components",
                    "To optimize React rendering",
                    "To memoize values"
                ],
                correct: 1,
                explanation: "useMemo returns a memoized value, recomputing only when dependencies change, useful for expensive calculations."
            },
            {
                id: 8,
                question: "What is the difference between controlled and uncontrolled components in React?",
                options: [
                    "Controlled components have React state, uncontrolled use DOM state",
                    "Controlled are class components, uncontrolled are function components",
                    "Controlled use hooks, uncontrolled don't",
                    "There is no difference"
                ],
                correct: 1,
                explanation: "Controlled components have form data handled by React state; uncontrolled components have form data handled by the DOM itself."
            },
            {
                id: 9,
                question: "What is React Concurrent Mode?",
                options: [
                    "A set of features that help React apps stay responsive",
                    "A mode for concurrent rendering",
                    "A performance optimization feature",
                    "All of the above"
                ],
                correct: 4,
                explanation: "Concurrent Mode is a set of new features that help React apps stay responsive and gracefully adjust to the user's device capabilities and network speed."
            },
            {
                id: 10,
                question: "What are React Server Components?",
                options: [
                    "Components that render on the server to reduce bundle size",
                    "Server-side React components",
                    "Components that run on a server",
                    "All of the above"
                ],
                correct: 4,
                explanation: "React Server Components allow developers to build apps that span the server and client, enabling faster page loads and smaller JavaScript bundles."
            }
        ]
    }
};

// Quiz state management
class QuizState {
    constructor() {
        this.currentQuiz = null;
        this.userAnswers = {};
        this.currentQuestionIndex = 0;
        this.startTime = null;
        this.timer = null;
        this.timeRemaining = 0;
        this.isSubmitted = false;
    }
    
    initQuiz(category, difficulty) {
        const config = JSON.parse(localStorage.getItem('quizConfig')) || {
            category: category || 'html',
            difficulty: difficulty || 'medium',
            totalQuestions: 10,
            timePerQuestion: 30
        };
        
        this.currentQuiz = {
            category: config.category,
            difficulty: config.difficulty,
            questions: this.getQuestions(config.category, config.difficulty, config.totalQuestions),
            config: config
        };
        
        this.userAnswers = {};
        this.currentQuestionIndex = 0;
        this.startTime = new Date();
        this.isSubmitted = false;
        
        // Set time based on difficulty
        const timeSettings = {
            easy: 45,
            medium: 30,
            hard: 20
        };
        
        this.timeRemaining = timeSettings[config.difficulty] || 30;
        
        // Save to localStorage
        this.saveToLocalStorage();
        
        return this.currentQuiz;
    }
    
    getQuestions(category, difficulty, count) {
        const allQuestions = quizData[category]?.[difficulty] || quizData.html.easy;
        // Return shuffled questions
        return [...allQuestions].sort(() => Math.random() - 0.5).slice(0, count);
    }
    
    getCurrentQuestion() {
        if (!this.currentQuiz || !this.currentQuiz.questions) return null;
        return this.currentQuiz.questions[this.currentQuestionIndex];
    }
    
    getTotalQuestions() {
        return this.currentQuiz?.questions?.length || 0;
    }
    
    answerQuestion(questionId, answerIndex) {
        this.userAnswers[questionId] = answerIndex;
        this.saveToLocalStorage();
    }
    
    getAnswer(questionId) {
        return this.userAnswers[questionId];
    }
    
    nextQuestion() {
        if (this.currentQuestionIndex < this.getTotalQuestions() - 1) {
            this.currentQuestionIndex++;
            this.resetTimer();
            this.saveToLocalStorage();
            return true;
        }
        return false;
    }
    
    prevQuestion() {
        if (this.currentQuestionIndex > 0) {
            this.currentQuestionIndex--;
            this.resetTimer();
            this.saveToLocalStorage();
            return true;
        }
        return false;
    }
    
    goToQuestion(index) {
        if (index >= 0 && index < this.getTotalQuestions()) {
            this.currentQuestionIndex = index;
            this.resetTimer();
            this.saveToLocalStorage();
            return true;
        }
        return false;
    }
    
    resetTimer() {
        const timeSettings = {
            easy: 45,
            medium: 30,
            hard: 20
        };
        
        this.timeRemaining = timeSettings[this.currentQuiz?.config?.difficulty] || 30;
    }
    
    decrementTimer() {
        if (this.timeRemaining > 0) {
            this.timeRemaining--;
            this.saveToLocalStorage();
            return this.timeRemaining;
        }
        return 0;
    }
    
    calculateResults() {
        if (!this.currentQuiz) return null;
        
        const totalQuestions = this.getTotalQuestions();
        let correct = 0;
        let wrong = 0;
        let unanswered = 0;
        
        this.currentQuiz.questions.forEach(question => {
            const userAnswer = this.userAnswers[question.id];
            
            if (userAnswer === undefined) {
                unanswered++;
            } else if (userAnswer === question.correct) {
                correct++;
            } else {
                wrong++;
            }
        });
        
        const scorePercentage = Math.round((correct / totalQuestions) * 100);
        
        // Calculate time taken
        const endTime = new Date();
        const timeDiff = endTime - this.startTime;
        const minutes = Math.floor(timeDiff / 60000);
        const seconds = Math.floor((timeDiff % 60000) / 1000);
        
        // Determine performance message
        let performanceMessage = '';
        let performanceDescription = '';
        
        if (scorePercentage >= 90) {
            performanceMessage = 'Excellent!';
            performanceDescription = 'You have mastered this topic. Outstanding performance!';
        } else if (scorePercentage >= 70) {
            performanceMessage = 'Good Job!';
            performanceDescription = 'You have a good understanding of this topic. Keep practicing to improve further.';
        } else if (scorePercentage >= 50) {
            performanceMessage = 'Fair';
            performanceDescription = 'You have basic knowledge but need more practice to improve.';
        } else {
            performanceMessage = 'Needs Improvement';
            performanceDescription = 'You need to study this topic more. Review the material and try again.';
        }
        
        const results = {
            category: this.currentQuiz.category,
            difficulty: this.currentQuiz.config.difficulty,
            totalQuestions,
            correct,
            wrong,
            unanswered,
            scorePercentage,
            timeTaken: `${minutes}:${seconds.toString().padStart(2, '0')}`,
            performanceMessage,
            performanceDescription,
            userAnswers: this.userAnswers,
            questions: this.currentQuiz.questions
        };
        
        // Save results to localStorage
        localStorage.setItem('quizResults', JSON.stringify(results));
        
        return results;
    }
    
    saveToLocalStorage() {
        const quizState = {
            currentQuiz: this.currentQuiz,
            userAnswers: this.userAnswers,
            currentQuestionIndex: this.currentQuestionIndex,
            startTime: this.startTime,
            timeRemaining: this.timeRemaining,
            isSubmitted: this.isSubmitted
        };
        
        localStorage.setItem('quizState', JSON.stringify(quizState));
    }
    
    loadFromLocalStorage() {
        const savedState = localStorage.getItem('quizState');
        if (savedState) {
            const state = JSON.parse(savedState);
            this.currentQuiz = state.currentQuiz;
            this.userAnswers = state.userAnswers;
            this.currentQuestionIndex = state.currentQuestionIndex;
            this.startTime = new Date(state.startTime);
            this.timeRemaining = state.timeRemaining;
            this.isSubmitted = state.isSubmitted;
        }
    }
    
    clearState() {
        this.currentQuiz = null;
        this.userAnswers = {};
        this.currentQuestionIndex = 0;
        this.startTime = null;
        this.timeRemaining = 0;
        this.isSubmitted = false;
        localStorage.removeItem('quizState');
    }
}

// Initialize global quiz state
const quizState = new QuizState();

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    const path = window.location.pathname;
    const page = path.split('/').pop();
    
    // Initialize based on current page
    switch(page) {
        case 'index.html':
        case '':
            initLandingPage();
            break;
        case 'quiz.html':
            initQuizPage();
            break;
        case 'results.html':
            initResultsPage();
            break;
        case 'categories.html':
            initCategoriesPage();
            break;
        case 'instructions.html':
            initInstructionsPage();
            break;
    }
});

// Landing page initialization
function initLandingPage() {
    // Add any interactive elements for landing page if needed
    console.log('Quiz Master Landing Page Loaded');
}

// Quiz page initialization
function initQuizPage() {
    // Get quiz configuration from URL or localStorage
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category') || 'html';
    const difficulty = urlParams.get('difficulty') || 'medium';
    
    // Initialize or load quiz state
    quizState.loadFromLocalStorage();
    
    if (!quizState.currentQuiz) {
        quizState.initQuiz(category, difficulty);
    }
    
    // Update UI with quiz info
    updateQuizUI();
    
    // Start the timer
    startQuizTimer();
    
    // Set up event listeners
    setupQuizEventListeners();
}

function updateQuizUI() {
    const quiz = quizState.currentQuiz;
    if (!quiz) return;
    
    // Update category and difficulty
    const categoryElement = document.getElementById('quiz-category');
    const difficultyElement = document.getElementById('quiz-difficulty');
    
    if (categoryElement) {
        const categoryNames = {
            html: 'HTML',
            css: 'CSS',
            js: 'JavaScript',
            react: 'React'
        };
        categoryElement.textContent = `${categoryNames[quiz.category]} Quiz`;
    }
    
    if (difficultyElement && difficultyElement.querySelector('span')) {
        difficultyElement.querySelector('span').textContent = quiz.config.difficulty.charAt(0).toUpperCase() + quiz.config.difficulty.slice(1);
    }
    
    // Update progress
    const currentQuestion = quizState.currentQuestionIndex + 1;
    const totalQuestions = quizState.getTotalQuestions();
    const progressPercentage = (currentQuestion / totalQuestions) * 100;
    
    const progressBar = document.getElementById('progress-bar');
    const currentQuestionElement = document.getElementById('current-question');
    const totalQuestionsElement = document.getElementById('total-questions');
    
    if (progressBar) {
        progressBar.style.width = `${progressPercentage}%`;
    }
    
    if (currentQuestionElement) {
        currentQuestionElement.textContent = currentQuestion;
    }
    
    if (totalQuestionsElement) {
        totalQuestionsElement.textContent = totalQuestions;
    }
    
    // Update answered count
    const answeredCount = Object.keys(quizState.userAnswers).length;
    const answeredCountElement = document.getElementById('answered-count');
    if (answeredCountElement) {
        answeredCountElement.textContent = answeredCount;
    }
    
    const totalCountElement = document.getElementById('total-count');
    if (totalCountElement) {
        totalCountElement.textContent = totalQuestions;
    }
    
    // Update question and options
    updateQuestionDisplay();
    
    // Update question navigation dots
    updateQuestionNavigation();
    
    // Update button states
    updateButtonStates();
}

function updateQuestionDisplay() {
    const question = quizState.getCurrentQuestion();
    if (!question) return;
    
    // Update question text
    const questionTextElement = document.getElementById('question-text');
    if (questionTextElement) {
        questionTextElement.textContent = question.question;
    }
    
    // Update options
    const optionsContainer = document.querySelector('.options-container');
    if (optionsContainer) {
        optionsContainer.innerHTML = '';
        
        question.options.forEach((option, index) => {
            const optionElement = document.createElement('div');
            optionElement.className = 'option';
            optionElement.dataset.id = index + 1;
            
            // Check if this option was selected
            const userAnswer = quizState.getAnswer(question.id);
            if (userAnswer === index + 1) {
                optionElement.classList.add('selected');
            }
            
            optionElement.innerHTML = `
                <span class="option-letter">${String.fromCharCode(65 + index)}</span>
                <p class="option-text">${option}</p>
            `;
            
            optionElement.addEventListener('click', () => selectOption(optionElement, question.id, index + 1));
            optionsContainer.appendChild(optionElement);
        });
    }
}

function updateQuestionNavigation() {
    const questionDotsContainer = document.getElementById('question-dots');
    if (!questionDotsContainer) return;
    
    questionDotsContainer.innerHTML = '';
    const totalQuestions = quizState.getTotalQuestions();
    
    for (let i = 0; i < totalQuestions; i++) {
        const dot = document.createElement('div');
        dot.className = 'question-dot';
        dot.textContent = i + 1;
        
        // Check if current question
        if (i === quizState.currentQuestionIndex) {
            dot.classList.add('current');
        }
        
        // Check if answered
        const question = quizState.currentQuiz.questions[i];
        if (quizState.userAnswers[question.id] !== undefined) {
            dot.classList.add('answered');
        }
        
        dot.addEventListener('click', () => {
            quizState.goToQuestion(i);
            updateQuizUI();
        });
        
        questionDotsContainer.appendChild(dot);
    }
}

function updateButtonStates() {
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const submitBtn = document.getElementById('submit-btn');
    
    if (!prevBtn || !nextBtn || !submitBtn) return;
    
    // Previous button
    prevBtn.disabled = quizState.currentQuestionIndex === 0;
    
    // Next/Submit button
    const totalQuestions = quizState.getTotalQuestions();
    const isLastQuestion = quizState.currentQuestionIndex === totalQuestions - 1;
    
    if (isLastQuestion) {
        nextBtn.style.display = 'none';
        submitBtn.style.display = 'inline-block';
    } else {
        nextBtn.style.display = 'inline-block';
        submitBtn.style.display = 'none';
    }
}

function selectOption(optionElement, questionId, answerIndex) {
    // Remove selected class from all options
    const allOptions = document.querySelectorAll('.option');
    allOptions.forEach(opt => opt.classList.remove('selected'));
    
    // Add selected class to clicked option
    optionElement.classList.add('selected');
    
    // Save answer
    quizState.answerQuestion(questionId, answerIndex);
    
    // Update answered count
    const answeredCount = Object.keys(quizState.userAnswers).length;
    const answeredCountElement = document.getElementById('answered-count');
    if (answeredCountElement) {
        answeredCountElement.textContent = answeredCount;
    }
    
    // Update question navigation dots
    updateQuestionNavigation();
}

function setupQuizEventListeners() {
    // Previous button
    const prevBtn = document.getElementById('prev-btn');
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            quizState.prevQuestion();
            updateQuizUI();
        });
    }
    
    // Next button
    const nextBtn = document.getElementById('next-btn');
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            quizState.nextQuestion();
            updateQuizUI();
        });
    }
    
    // Submit button
    const submitBtn = document.getElementById('submit-btn');
    if (submitBtn) {
        submitBtn.addEventListener('click', submitQuiz);
    }
}

function startQuizTimer() {
    const timerElement = document.getElementById('timer');
    if (!timerElement) return;
    
    // Update timer immediately
    timerElement.textContent = quizState.timeRemaining;
    
    // Start timer interval
    quizState.timer = setInterval(() => {
        const timeRemaining = quizState.decrementTimer();
        timerElement.textContent = timeRemaining;
        
        if (timeRemaining <= 0) {
            // Time's up for this question
            clearInterval(quizState.timer);
            
            // Auto-advance to next question or submit if last question
            const totalQuestions = quizState.getTotalQuestions();
            const isLastQuestion = quizState.currentQuestionIndex === totalQuestions - 1;
            
            if (!isLastQuestion) {
                setTimeout(() => {
                    quizState.nextQuestion();
                    updateQuizUI();
                    startQuizTimer();
                }, 1000);
            } else {
                setTimeout(submitQuiz, 1000);
            }
        }
    }, 1000);
}

function submitQuiz() {
    clearInterval(quizState.timer);
    
    // Calculate results
    const results = quizState.calculateResults();
    
    // Clear quiz state
    quizState.clearState();
    
    // Redirect to results page
    window.location.href = 'results.html';
}

// Results page initialization
function initResultsPage() {
    const results = JSON.parse(localStorage.getItem('quizResults'));
    
    if (!results) {
        window.location.href = 'index.html';
        return;
    }
    
    updateResultsUI(results);
    setupResultsEventListeners();
}

function updateResultsUI(results) {
    // Update subtitle
    const subtitleElement = document.getElementById('results-subtitle');
    if (subtitleElement) {
        const categoryNames = {
            html: 'HTML',
            css: 'CSS',
            js: 'JavaScript',
            react: 'React'
        };
        const difficulty = results.difficulty.charAt(0).toUpperCase() + results.difficulty.slice(1);
        subtitleElement.textContent = `${categoryNames[results.category]} Quiz - ${difficulty} Difficulty`;
    }
    
    // Update score percentage
    const scorePercentageElement = document.getElementById('score-percentage');
    if (scorePercentageElement) {
        scorePercentageElement.textContent = `${results.scorePercentage}%`;
    }
    
    // Update score circle
    const scoreCircle = document.getElementById('score-circle');
    if (scoreCircle) {
        const circumference = 565.48; // 2 * π * r (r = 90)
        const offset = circumference - (results.scorePercentage / 100) * circumference;
        scoreCircle.style.strokeDashoffset = offset;
    }
    
    // Update performance text
    const performanceTextElement = document.getElementById('performance-text');
    if (performanceTextElement) {
        performanceTextElement.textContent = results.performanceMessage;
    }
    
    const performanceDescriptionElement = document.getElementById('performance-description');
    if (performanceDescriptionElement) {
        performanceDescriptionElement.textContent = results.performanceDescription;
    }
    
    // Update stats
    document.getElementById('correct-count').textContent = results.correct;
    document.getElementById('wrong-count').textContent = results.wrong;
    document.getElementById('total-questions').textContent = results.totalQuestions;
    document.getElementById('time-taken').textContent = results.timeTaken;
    
    // Update breakdown list
    updateBreakdownList(results);
}

function updateBreakdownList(results) {
    const breakdownList = document.getElementById('breakdown-list');
    if (!breakdownList) return;
    
    breakdownList.innerHTML = '';
    
    results.questions.forEach((question, index) => {
        const userAnswer = results.userAnswers[question.id];
        const isCorrect = userAnswer === question.correct;
        const isAnswered = userAnswer !== undefined;
        
        const item = document.createElement('div');
        item.className = `breakdown-item ${isCorrect ? 'correct' : 'wrong'}`;
        
        let statusText = '';
        if (!isAnswered) {
            statusText = 'Not Answered';
        } else if (isCorrect) {
            statusText = 'Correct';
        } else {
            statusText = 'Wrong';
        }
        
        item.innerHTML = `
            <div class="breakdown-item-number">${index + 1}</div>
            <div class="breakdown-item-question">${question.question}</div>
            <div class="breakdown-item-status ${isCorrect ? 'correct' : 'wrong'}">${statusText}</div>
        `;
        
        breakdownList.appendChild(item);
    });
}

function setupResultsEventListeners() {
    // Retry button - goes back to quiz with same settings
    const retryBtn = document.querySelector('a[href="quiz.html"]');
    if (retryBtn) {
        retryBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Get category and difficulty from results
            const results = JSON.parse(localStorage.getItem('quizResults'));
            if (results) {
                window.location.href = `quiz.html?category=${results.category}&difficulty=${results.difficulty}`;
            } else {
                window.location.href = 'quiz.html';
            }
        });
    }
}

// Categories page initialization
function initCategoriesPage() {
    setupCategorySelection();
    setupDifficultySelection();
    setupStartQuizButton();
    
    // Initialize preview with default values
    updateQuizPreview('html', 'medium');
}

function setupCategorySelection() {
    const categoryOptions = document.querySelectorAll('.category-option');
    
    categoryOptions.forEach(option => {
        option.addEventListener('click', function() {
            // Remove active class from all category options
            categoryOptions.forEach(opt => opt.classList.remove('active'));
            
            // Add active class to clicked option
            this.classList.add('active');
            
            // Get selected category
            const category = this.dataset.category;
            
            // Get selected difficulty
            const activeDifficulty = document.querySelector('.difficulty-option.active');
            const difficulty = activeDifficulty ? activeDifficulty.dataset.difficulty : 'medium';
            
            // Update quiz preview
            updateQuizPreview(category, difficulty);
        });
    });
}

function setupDifficultySelection() {
    const difficultyOptions = document.querySelectorAll('.difficulty-option');
    
    difficultyOptions.forEach(option => {
        option.addEventListener('click', function() {
            // Remove active class from all difficulty options
            difficultyOptions.forEach(opt => opt.classList.remove('active'));
            
            // Add active class to clicked option
            this.classList.add('active');
            
            // Get selected category
            const activeCategory = document.querySelector('.category-option.active');
            const category = activeCategory ? activeCategory.dataset.category : 'html';
            
            // Get selected difficulty
            const difficulty = this.dataset.difficulty;
            
            // Update quiz preview
            updateQuizPreview(category, difficulty);
        });
    });
}

function updateQuizPreview(category, difficulty) {
    // Update category name
    const categoryNames = {
        html: 'HTML',
        css: 'CSS',
        js: 'JavaScript',
        react: 'React'
    };
    
    const previewCategoryElement = document.getElementById('preview-category');
    if (previewCategoryElement) {
        previewCategoryElement.textContent = `${categoryNames[category]} Quiz`;
    }
    
    // Update difficulty
    const previewDifficultyElement = document.getElementById('preview-difficulty');
    if (previewDifficultyElement) {
        previewDifficultyElement.textContent = difficulty.charAt(0).toUpperCase() + difficulty.slice(1);
        previewDifficultyElement.className = `preview-difficulty ${difficulty}`;
    }
    
    // Update time per question
    const timeSettings = {
        easy: '45 seconds per question',
        medium: '30 seconds per question',
        hard: '20 seconds per question'
    };
    
    const previewTimeElement = document.getElementById('preview-time');
    if (previewTimeElement) {
        previewTimeElement.textContent = timeSettings[difficulty] || '30 seconds per question';
    }
    
    // Update points
    const previewPointsElement = document.getElementById('preview-points');
    if (previewPointsElement) {
        previewPointsElement.textContent = '10 points per correct answer';
    }
    
    // Update description
    const descriptions = {
        html: {
            easy: 'Test your basic HTML knowledge with this beginner-friendly quiz. Perfect for those starting their web development journey.',
            medium: 'Challenge your HTML skills with intermediate-level questions covering HTML5, semantic elements, forms, and accessibility.',
            hard: 'Master advanced HTML concepts with challenging questions on HTML5 APIs, optimization techniques, and best practices.'
        },
        css: {
            easy: 'Learn CSS fundamentals with this beginner quiz covering basic selectors, properties, and styling techniques.',
            medium: 'Test your CSS skills with intermediate questions on Box Model, Flexbox, responsive design, and animations.',
            hard: 'Challenge yourself with advanced CSS concepts including Grid, custom properties, transformations, and performance optimization.'
        },
        js: {
            easy: 'Start your JavaScript journey with basic concepts, syntax, and simple programming challenges.',
            medium: 'Test your JavaScript knowledge with intermediate topics like closures, promises, DOM manipulation, and ES6 features.',
            hard: 'Master advanced JavaScript concepts including async/await, design patterns, performance optimization, and modern APIs.'
        },
        react: {
            easy: 'Learn React basics with this beginner quiz covering components, props, state, and JSX fundamentals.',
            medium: 'Test your React skills with intermediate topics like hooks, context API, lifecycle methods, and component patterns.',
            hard: 'Master advanced React concepts including performance optimization, custom hooks, advanced patterns, and concurrent features.'
        }
    };
    
    const previewDescriptionElement = document.getElementById('preview-description');
    if (previewDescriptionElement) {
        previewDescriptionElement.textContent = descriptions[category]?.[difficulty] || 'Test your knowledge with this challenging quiz.';
    }
}

function setupStartQuizButton() {
    const startQuizBtn = document.getElementById('start-quiz-btn');
    if (startQuizBtn) {
        startQuizBtn.addEventListener('click', function() {
            // Get selected category
            const activeCategory = document.querySelector('.category-option.active');
            const category = activeCategory ? activeCategory.dataset.category : 'html';
            
            // Get selected difficulty
            const activeDifficulty = document.querySelector('.difficulty-option.active');
            const difficulty = activeDifficulty ? activeDifficulty.dataset.difficulty : 'medium';
            
            // Save configuration to localStorage
            const quizConfig = {
                category: category,
                difficulty: difficulty,
                totalQuestions: 10,
                timePerQuestion: difficulty === 'easy' ? 45 : difficulty === 'medium' ? 30 : 20
            };
            
            localStorage.setItem('quizConfig', JSON.stringify(quizConfig));
            
            // Clear any previous quiz state
            quizState.clearState();
            
            // Redirect to quiz page
            window.location.href = `quiz.html?category=${category}&difficulty=${difficulty}`;
        });
    }
}

// Instructions page initialization
function initInstructionsPage() {
    // Nothing special needed for instructions page
    console.log('Instructions page loaded');
}