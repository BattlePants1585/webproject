// Lesson content and quiz questions
const lessons = [
  {
    title: "Network security",
    weeks: "1–2",
    icon: '<circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4" ry="10"/><path d="M2 12h20"/>',
    intro:
      "Follow a request from browser to server and see what HTTPS protects.",
    heading: "From a name to a connection",
    body: "Your browser acts as a client. It uses DNS to look up an address for the host in a URL, then connects to a server. The path identifies the resource being requested. A familiar word in the path tells you very little about who runs the server.",
    example:
      "A campus link points to https://news.example/school.example/login. The host is news.example. Everything after the first slash following that host is part of the path.",
    action:
      "Check the hostname before entering information. HTTPS uses TLS to protect data in transit and verify the server for that hostname. Even an imitation site can have a valid certificate for its own name.",
    question: "A link opens over HTTPS. What does that tell you?",
    options: [
      "The site belongs to your school",
      "The connection to the verified host is encrypted",
      "Every download is safe",
    ],
    answer: 1,
    why: "HTTPS protects the connection. You still need to check whether the hostname belongs to the organization you intended to visit.",
  },
  {
    title: "Cookies & sessions",
    weeks: "2, 5",
    icon: '<path d="M21.5 13A9.5 9.5 0 1 1 11 2.5Q10 8 15 8Q15 13 21.5 13Z"/><path d="M8 10h.2M12 16h.2M7 15h.2M17 3h.2M21 7h.2"/>',
    intro:
      "Learn how sites remember you and why a session cookie needs protection.",
    heading: "How a login lasts across requests",
    body: "HTTP requests are independent. After sign-in, a server can create a session and send its identifier in a cookie. The browser automatically includes the cookie on matching requests. The server uses that identifier to find the signed-in account.",
    example:
      "You close a library computer’s browser tab after checking grades. Another student opens the portal and sees your account because the browser still has a valid cookie.",
    action:
      "Sign out on shared devices. The application should invalidate the session on the server. Developers can use Secure to limit cookie transmission to HTTPS and HttpOnly to keep page scripts from reading the cookie.",
    question: "Which action ends a server-managed session most reliably?",
    options: [
      "Close the tab",
      "Clear the browsing history",
      "Sign out so the server invalidates the session",
    ],
    answer: 2,
    why: "Closing a tab or clearing history can leave a valid session behind. Server-side invalidation makes the old identifier unusable.",
  },
  {
    title: "Cross-site scripting",
    weeks: "3–5",
    icon: '<path d="m7 6-6 6 6 6m10-12 6 6-6 6M14 3l-4 18"/>',
    intro:
      "Explore how browsers interpret page content and how to display user input safely.",
    heading: "When text becomes markup",
    body: "The browser parses HTML into a tree called the Document Object Model (DOM). JavaScript can change this tree. Cross-site scripting (XSS) happens when untrusted content can run as code in a site’s page.",
    example:
      "A forum saves a comment and shows it to every visitor. If the page inserts the comment as raw HTML, the browser can interpret parts of the comment as active markup. A preview built entirely in the browser can have the same problem.",
    action:
      "For a plain-text comment, assign the string to the element’s textContent property. If formatting is required, use a maintained HTML sanitizer with a narrow list of allowed markup.",
    question: "Which DOM property should display a comment as plain text?",
    options: ["textContent", "innerHTML", "outerHTML"],
    answer: 0,
    why: "textContent inserts literal text. Assigning strings to innerHTML or outerHTML asks the browser to parse markup.",
  },
  {
    title: "Identity & access",
    weeks: "5–6",
    icon: '<rect x="4" y="10" width="16" height="12" rx="3"/><path d="M7 10V7a5 5 0 0 1 10 0v3m-5 5v3"/>',
    intro:
      "Separate proof of identity from permission to view or change a resource.",
    heading: "Two checks behind one action",
    body: "Authentication verifies identity. Authorization decides whether that identity has permission to perform an action on a specific resource. A role can group permissions, while ownership can limit which records a person may edit.",
    example:
      "A student signs in and opens an assignment. Both the student and instructor can read it, but only the instructor assigned to the class can change the grade.",
    action:
      "Have the server check permission for each protected request. Hiding the grade button helps navigation, but the server must enforce the rule even when the interface is skipped.",
    question:
      "The server checks whether a signed-in instructor may grade this class. Which process is this?",
    options: ["Authentication", "Authorization", "DNS resolution"],
    answer: 1,
    why: "The instructor’s identity is already established. The remaining decision concerns permission for this class.",
  },
  {
    title: "SQL injection",
    weeks: "5, 7",
    icon: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5M3 12a9 3 0 0 0 18 0"/>',
    intro:
      "See how parameterized queries keep database instructions separate from data.",
    heading: "Keep the query structure fixed",
    body: "A dynamic server can query a database to build a response. SQL injection becomes possible when an application combines untrusted strings with SQL instructions in a way that lets the input change the query’s meaning.",
    example:
      "A student searches a directory for O’Neil using a straight apostrophe. A query assembled by joining strings may treat the apostrophe as a delimiter. Rejecting names with punctuation would exclude legitimate users.",
    action:
      "Use a parameterized query. Write the SQL with placeholders and supply the values through the database driver’s binding interface. The entire name stays a value, including its punctuation.",
    question:
      "How should a directory search handle names containing apostrophes?",
    options: [
      "Remove all punctuation",
      "Join the name directly into SQL",
      "Bind the name as a query parameter",
    ],
    answer: 2,
    why: "Binding preserves the name while keeping its characters separate from SQL syntax.",
  },
  {
    title: "Mobile security",
    weeks: "9",
    icon: '<rect x="5" y="2" width="14" height="20" rx="3"/><path d="M11 18h2M10 5h4"/>',
    intro:
      "Consider app permissions, operating system updates and device restrictions.",
    heading: "What an app can reach",
    body: "Mobile operating systems isolate apps and mediate access to resources such as contacts and location. Rooting Android or jailbreaking iOS can weaken those restrictions. An older device may also stop receiving fixes while its apps still work.",
    example:
      "A weather app offers forecasts by city but asks to track your precise location all day. A manual city selection can give you the forecast without sharing a record of your movements.",
    action:
      "Match permissions to the feature you use. Prefer limited access when it works, review existing grants and check that your device still receives security updates.",
    question:
      "A weather app accepts a city name. Which choice shares the least location information while still giving a local forecast?",
    options: [
      "Enter the city manually",
      "Allow precise location while using the app",
      "Allow continuous precise tracking",
    ],
    answer: 0,
    why: "A city is enough for this feature. Both other options provide more precise information than the forecast requires.",
  },
];

// Shared page elements
const main = document.querySelector("main");
const button = (url, label) =>
  /* HTML */ `<a class="btn" href="#${url}">${label} <span>→</span></a>`;
const num = (i) => String(i + 1).padStart(2, "0");
const icon = (i) =>
  /* HTML */ `<div class="icon c${i}">
    <svg
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.9"
      stroke-linejoin="round"
      stroke-linecap="round"
    >
      ${lessons[i].icon}
    </svg>
  </div>`;

// Home page and topic cards
const home = /* HTML */ `<section class="hero">
    <div class="wrap intro">
      <h1>Web security<br /><em>essentials.</em></h1>
      <p class="byline">Build your understanding of web security with six short lessons and an interactive quiz.</p>
      <div class="actions">
        ${button("topics", "Explore topics")}
        <a class="secondary" href="#quiz">Take quiz</a>
      </div>
    </div>
  </section>
  <section class="wrap" id="topics">
    <div class="row">
      <h2>Security topics</h2>
      <small>06 lessons</small>
    </div>
    <div class="grid">
      ${lessons
        .map(
          (l, i) =>
            /* HTML */ `<a class="card" href="#lesson-${i + 1}"
              ><div class="row">${icon(i)}<b>${num(i)}</b></div>
              <h3>${l.title}</h3>
              <p>${l.intro}</p>
              <strong>View lesson &nbsp; →</strong></a
            >`,
        )
        .join("")}
    </div>
  </section>`;

// Individual lesson
function lesson(i) {
  const l = lessons[i];
  return /* HTML */ `<article>
    <a href="#topics">← All topics</a>
    <div class="panel">
      ${icon(i)}<small
        >Lesson ${num(i)} / 06 · Week${l.weeks.length > 1 ? "s" : ""}
        ${l.weeks}</small
      >
      <h1>${l.title}</h1>
      <p>${l.intro}</p>
      <h2>${l.heading}</h2>
      <p>${l.body}</p>
      <aside>
        <h3>In practice</h3>
        ${l.example}
      </aside>
      <h2>What to do</h2>
      <p>${l.action}</p>
      <div class="actions">
        ${i < 5
          ? button("lesson-" + (i + 2), "Next lesson")
          : button("quiz", "Take quiz")}
      </div>
    </div>
  </article>`;
}

// Quiz and answer feedback
let responses = [];
function quiz() {
  const i = responses.length,
    l = lessons[i];
  const score = responses.filter((a, j) => a === lessons[j].answer).length;
  main.innerHTML = /* HTML */ `<article>
    <a href="#topics">← All topics</a>
    <div class="panel">
      <small
        >Knowledge check ·
        ${l ? "Question " + (i + 1) + " of 6" : "Results"}</small
      >
      ${l
        ? /* HTML */ `<progress
              value="${i}"
              max="6"
              aria-label="Answered"
            ></progress>
            <h1>${l.question}</h1>
            ${l.options
              .map(
                (o, j) =>
                  /* HTML */ `<button class="choice">
                    ${"ABC"[j]} &nbsp; ${o}
                  </button>`,
              )
              .join("")}
            <div role="status"></div>
            <button hidden class="btn" id="next">
              ${i === 5 ? "See results" : "Next question"} →
            </button>`
        : /* HTML */ `<h1>You scored ${score} out of 6</h1>
            <p>Choose a lesson to review your answers.</p>
            ${lessons
              .map(
                (item, j) =>
                  /* HTML */ `<a class="review" href="#lesson-${j + 1}"
                    >${responses[j] === item.answer ? "✓ Correct" : "✗ Missed"}
                    · ${item.title} →</a
                  >`,
              )
              .join("")}<button class="btn" id="retry">Try again</button>`}
    </div>
  </article>`;
  main.focus();
  if (!l) {
    document.querySelector("#retry").onclick = () => {
      responses = [];
      quiz();
    };
    return;
  }
  const choices = [...main.querySelectorAll(".choice")];
  const next = document.querySelector("#next");
  choices.forEach(
    (el, j) =>
      (el.onclick = () => {
        responses.push(j);
        choices.forEach((c) => (c.disabled = true));
        choices[l.answer].classList.add("right");
        if (j !== l.answer) el.classList.add("wrong");
        main.querySelector("[role=status]").innerHTML = /* HTML */ `<aside>
          <b
            >${j === l.answer
              ? "Correct!"
              : "Incorrect. Answer — " + l.options[l.answer] + "."}</b
          >
          ${l.why}
        </aside>`;
        next.hidden = false;
        next.focus();
      }),
  );
  next.onclick = quiz;
}

// Navigation
function render() {
  const route = location.hash.slice(1);
  const i = lessons.findIndex((_, j) => route === "lesson-" + (j + 1));
  document.title =
    (i >= 0
      ? lessons[i].title
      : route === "quiz"
        ? "Quiz"
        : "Web security essentials") + " | Web Project";
  document
    .querySelectorAll("nav a")
    .forEach((a, j) =>
      a.classList.toggle(
        "active",
        j === (i >= 0 || route === "topics" ? 1 : route === "quiz" ? 2 : 0),
      ),
    );
  if (route === "quiz") {
    responses = [];
    quiz();
  } else main.innerHTML = i >= 0 ? lesson(i) : home;
  main.focus({ preventScroll: true });
  if (route === "topics") document.querySelector("#topics").scrollIntoView();
  else window.scrollTo(0, 0);
}
window.addEventListener("hashchange", render);
render();
