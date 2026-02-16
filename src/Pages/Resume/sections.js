
export function SoftSkills() {
    return (
        <ul className="pt-md-0">
            <li><span style={{ color: 'var(--spark)' }}>Resourceful</span>  in overcoming obstacles.</li>
            <li><span style={{ color: 'var(--spark' }}>Personable</span>, works productively as member of a diverse team.</li>
            <li><span style={{ color: 'var(--spark' }}>Proactive</span> in identifying and solving problems.</li>
            <li><span style={{ color: 'var(--spark' }}>Diligent</span> and <span style={{ color: 'var(--spark' }}>driven</span> to iterate towards continual self-improvement. </li>
        </ul>
    )
}

export function Competencies({ wide }) {
    return (
        <>
            <p className="mb-1"> <span className="text-decoration-underline">Server Side Development</span> {wide && <small>- (back end)</small>} </p>
            <ul className="">
                <li>Extensive Use of the <em>Node.js</em> library and associated built-in utilities</li>
                <li>Creating robust http servers utilizing the <em>Express.js</em> framework, plus some experience with <em>Web Sockets</em> and Web Socket Servers.</li>
                <li>Integrating database functionality with <em>MongoDB</em> and <em>Mongoose.js</em></li>
                <li>Implementing quality assurance and testing, primarily with <em>Mocha.js</em></li>
            </ul>
            <p className="mb-1"> <span className="text-decoration-underline">Client Side Development</span> {wide && <small>- (front end)</small>}</p>
            <ul>
                <li>Well versed in <em>React.js</em> framework for creating dynamic UI, utilizing modern best practices such as function components and hooks</li>
                <li>Creating modern <em>Single Page Applications (SPA)s</em> by using Webpack to bundle projects and React-router to simulate traditional navigation</li>
                <li>Using the <em>Bootstrap</em> and <em>React-Bootstrap</em> frameworks to efficiently implement UIs responsive to device screen width</li>
            </ul>
            <p className="mb-1"> <span className="text-decoration-underline">General Programming</span> </p>
            <ul>
                <li>Trained in the <em>Object Oriented</em> programming style using <em>Java</em> and <em>JavaScript</em>, fluent in essential programming concepts and methodologies</li>
                <li>Working knowledge of fundamental <em>algorithms and data-structures</em> and their relevant performance characteristics </li>
                <li>Proficient with <em>Git</em> version control tools</li>
            </ul>
        </>
    )
}

export function Education() {
    return (
        <>
            <p className="mb-1"> <span className="text-decoration-underline">The Last Mile</span> <small className="ms-2">--Jackson, MI</small> </p>
            <ul>
                <li>(Sep 2022 - Aug 2024) - Completed 1600+ hours of hands-on vocational training in full stack web development.</li>
            </ul>
            <p className="mb-1"> <span className="text-decoration-underline">University of Notre Dame</span> <small className="ms-2">--South Bend, IN</small> </p>
            <ul>
                <li>(2009 – 2012)  - Completed 120 credits in pursuit of Bachelor’s Degrees in “Science Pre-Professional Studies” (Pre-Med) and Psychology</li>
            </ul>
            <p className="mb-1"> <span className="text-decoration-underline">University of Detroit Jesuit High School</span> <small className="ms-2">--Detroit, MI</small> </p>
            <ul>
                <li>(2005 – 2009)  - Awarded diploma upon graduating with honors</li>
            </ul>
        </>
    )
}

export function Projects() {
    return (
        <>
            <p className="mb-2"> <span className="text-decoration-underline">Tesseract</span> <small className="ms-2">--Student Thesis Project</small> </p>
            <p className="mb-1 resumeFont1">Tesseract is a multiplayer 3-D game application utilizing every aspect of the MERN stack (MongoDB, Express, React, and Node).<br /> App is a true SPA where;</p>
            <ul>
                <li>Players can <em>create their own secure profiles</em> to log in and out of app</li>
                <li><em>Search for other players</em> currently logged in to the app and invite them to play a live-action, 2 person game.</li>
                <li>Gameplay occurs in a manipulable 3-D space, where players <em>cooperate in real time over a Web Socket connection</em>.</li>
            </ul>
        </>
    )
}

export function Experience() {
    return (
        <ul className="pt-md-0">
            <li>1 year Full MERN Stack Developer (MongoDB, Express, React, and Node)</li>
            <li>2 years Web Development (JavaScript, HTML, CSS, et al) </li>
        </ul>
    )
}

export function WorkHistory() {
    return (
        <>
            <div>
                <p className="mb-0"> <span className="text-decoration-underline">Computer Coding Vocational Tutor</span></p>
                <p className="mb-1">--The Last Mile, <small>(May 2023 - Present)</small></p>
                <ul>
                    <li>Responsible for assisting students learning Web Development Fundamentals (HTML, CSS. and JS) and the MERN software stack by providing 1-on-1 instruction, suggested readings, and occasional group lectures. </li>
                </ul>
            </div>
            <div>
                <p className="mb-0"> <span className="text-decoration-underline">GED Classrom Tutor</span></p>
                <p className="mb-1">--Education Dept, MDOC <small>(Mar 2022 - Sep 2022)</small></p>
                <ul>
                    <li>Responsibilities centered on helping incarcerated adult students from a wide array of cultural backgrounds and educational levels to  pass all phases of their GED Exams by providing 1-on-1 instruction.</li>
                </ul>
            </div>
            <div>
                <p className="mb-0"> <span className="text-decoration-underline">Office Clerk</span></p>
                <p className="mb-1">--Classification Dept, MDOC <small>(2017 - 2021)</small></p>
                <ul>
                    <li>Multifaceted role, provided weekly ~60 min orientation seminars for new arrivals, established and maintained efficient physical record-keeping system tracking employment status and payroll data for +1,000 inmates.</li>
                </ul>
            </div>
        </>
    )
}


export const resumeItems = [
    {
        header: {
            headText: "View as PDF",
            icon: 'file-pdf',
        },
        id: 'pdf',
        href: null,
        Element: () => <div></div>,
        modal: {
            showing: true,
            bodyType: 'resumePDF',
            size: 'xl',
            contentClass: 'p-2',
            dialogClass: 'resumeModal'
        }
    },
    {
        header: {
            headText: "Competencies", 
            wideHeadText: "Core Competencies",
            icon: 'clipboard-check',
            w0: 73,
            h0: 163
            // w0: 83,
            // h0: 203
        },
        id: 'competencies',
        href: '#competencies',
        Element: Competencies,
    },
    {
        header: {
            headText: "Education",
            icon: 'graduation-cap',
            w0: 135,
            h0: 250
        },
        id: 'education',
        href: '#education',
        Element: Education,
    },
    {
        header: {
            headText: "Major Projects",
            icon: 'hammer',
            w0: 323,
            h0: 94
        },
        id: 'projects',
        href: '#projects',
        Element: Projects,
    },
    {
        header: {
            headText: "Experience",
            icon: 'seedling',
            w0: 58,
            h0: 121
        },
        id: 'experience',
        href: '#experience',
        Element: Experience,
    },
    {
        header: {
            headText: "Work History",
            icon: 'shoe-prints',
        },
        id: 'history',
        href: '#history',
        Element: WorkHistory,
    },
    {
        header: {
            headText: "Soft Skills",
            icon: 'puzzle-piece',
        },
        id: 'skills',
        href: '#skills',
        Element: SoftSkills,
    },
]