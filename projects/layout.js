/** @format */

let headerContent = `
    <div class = "title">
      <a href = "./../index.html" id = "plainLink"><h1>Jakobus Hettinga</h1></a>
    </div>
    <div class = "navButtons">
      <a href = "./../about.html" id = "plainLink"><h1>about</h1></a>
      <a href = "./../projects.html" id = "plainLink"><h1>projects</h1></a>
      <a href = "./../contact.html" id = "plainLink"><h1>contact</h1></a>
    </div>`;
let footerContent = `
<div>
      <p>Copyright &copy; 2027.<br>
      Website designed and created by Jakobus Hettinga</p>
    </div>
    <div>
      <p>Contact:<br>
      <a href = "https://www.linkedin.com/in/jakobus-hettinga/" target = "_blank" id = "plainLink">LinkedIn</a> | <a href = "https://github.com/jchettinga" target = "_blank" id = "plainLink">GitHub</a> | <a href = "./../contact.html" id = "plainLink">Email</a></p>
    </div>`;

document.getElementById("header").innerHTML = headerContent;
document.getElementById("footer").innerHTML = footerContent;

document.documentElement.style.setProperty(
  "--header-height-value",
  document.querySelector("#header").offsetHeight + "px",
);

document.documentElement.style.setProperty(
  "--footer-height-value",
  document.querySelector("#footer").offsetHeight + "px",
);
