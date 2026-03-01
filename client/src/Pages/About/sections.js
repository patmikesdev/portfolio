import QuoteBlock from './QuoteBlock.js'
import { useMemo } from 'react'

export function PersonalStatement({ wide }) {
    return (
        <>
            <p className={`avenir ${wide ? '' : 'px-2'}`} style={{ textIndent: wide ? '2rem' : 'none', textAlign: wide ? 'start' : 'justify'/*'center'*/ }}>
                It's been said before that "Not all those who wander are lost". Now my own journey to this point has taken me through wilderness deep enough to test this proverb to its outermost limits, but thankfully it’s held true so far. And if our wisdom really is that “vantage point from which we come at last to regard the world”, then at the very least I can safely say the perspective I’ve acquired along this way is undeniably unique.
            </p>
            <p className={`avenir ${wide ? '' : 'px-2'}`} style={{ textIndent: wide ? '2rem' : 'none', textAlign: wide ? 'start' : 'justify'/*'center'*/ }}>
                Still, I’ve wrestled a great deal with the question of how much of this journey it would be wise to share here. Unflattering as it is, rather than making oblique references or speaking in vague generalities, I think it’s best I simply address it head on. So – when I was a 21 year old pre-med student, I committed a terrible mistake for which I had to spend the next 12 years of my life incarcerated. Upon reading this, I can certainly understand any potential employer instantly moving on to their next deserving candidate. However it is my hope, and one in which I’ve invested a great deal of time and effort, that there are people out there willing to offer me a second chance. I know I have a tremendous amount to offer in return.
            </p>
            <p className={`avenir ${wide ? '' : 'px-2'}`} style={{ textIndent: wide ? '2rem' : 'none', textAlign: wide ? 'start' : 'justify'/*'center'*/ }}>
                I will always carry a profound regret for the decisions I made as younger man. Yet I also feel the time I spent in atonement for them has been genuinely transformative. It forced me to reinvent myself, to forge new dreams for my future, and in so doing, to think more deeply about the person I was and the person I wanted to be. As I discovered new appreciations for the many gifts with which I’d been blessed, in time, the crater of my old life became a reservoir filled with gratitude. Whether for the academic talents with which I’d been born, the education which taught me how to develop them, or – most of all – for the people in my life whose constant love and support guided me through this wilderness, that spirit of gratitude began to infuse all of my endeavors with energy and purpose. It nourished my seedling ambitions as they were taking root and allowed me to cultivate a powerful new work ethic.
            </p>
            <p className={`avenir ${wide ? '' : 'px-2'}`} style={{ textIndent: wide ? '2rem' : 'none', textAlign: wide ? 'start' : 'justify'/*'center'*/ }}>
                Without that drive or support, I would have never been able to overcome the numerous obstacles impeding my pursuit of a career in computer science during my incarceration. When I first set out, I didn’t even have an actual computer, let alone internet access. All I had was pencil and paper, an introductory computer science textbook that taught Java, and correspondence by mail with a good friend who had earned his degree in the field and was willing to assist me. And time... It took several years, but after having wrote countless iterations of practice problems out by hand, there was nothing quite like the satisfaction of mailing out my solutions for my friend to execute at home, and then seeing his response days or weeks later confirming it had actually worked! When I described the setup to my godfather, a retired mechanical engineering professor, he was instantly reminded of what it was like for him to learn programming back in the 1970s when he would have to leave his punchcards overnight for an operator to feed in to the single machine all students shared.
            </p>
            <p className={`avenir ${wide ? '' : 'px-2'}`} style={{ textIndent: wide ? '2rem' : 'none', textAlign: wide ? 'start' : 'justify'/*'center'*/ }}>
                To my extreme good fortune, my situation radically improved once I was able to enroll in a program offered by The Last Mile, a nonprofit dedicated to helping the incarcerated learn web development skills in order that they might pursue future careers in the tech industry upon their release. Once I started their program, I quickly realized the conceptual foundation I’d established during my independent studies was a perfect compliment to their curriculum which focused more on practical application. I had finally graduated from pen and paper to a full suite of professional grade tools and resources, and I could not have dreamt up a better sort of opportunity. I feel I was truly able to thrive in that setting and that I’ve built a valuable and diverse skill set. As evidence for that claim, I developed both this entire portfolio and my thesis project (a multiplayer 3D puzzle game) while I was still incarcerated without ever accessing the broader internet.
            </p>
            <p className={`avenir ${wide ? '' : 'px-2'}`} style={{ textIndent: wide ? '2rem' : 'none', textAlign: wide ? 'start' : 'justify'/*'center'*/ }}>
                That said, when it comes to either programming or just life in general, I know I certainly still have a great deal left to learn. My journey is just getting started, and if at some point down this road your path should cross with mine, then I look forward to sharing more of my story and perhaps even a part of your own journey as we work together towards some mutual future goal. Until then, I appreciate the time you’ve given me and I hope that it’s inspired you in some small way.
            </p>
            <div className="d-flex w-100 avenir mb-2">
                <div className="d-flex justify-content-center" style={{ flexGrow: 1 }}>
                    <hr style={{ flexGrow: 1, alignSelf: 'center' }}></hr>
                    <i className="fa fa-atom align-self-center mx-2 spark" style={{ height: 'fit-content' }}></i>
                    <hr style={{ flexGrow: 1, alignSelf: 'center' }}></hr>
                </div>
                <p className="mx-4 mb-0 text-end">
                    Safe Travels!
                    <br></br>
                    -- Patrick
                </p>
            </div>
        </>
    )
}

export function Inspiration() {
    //Why Programming?
    const quotes = useMemo(() => {
        return [
            {
                quote: <span className="text-wrap rocky" >"The work will teach you how to do it."</span>,
                author: 'Frank Wilczek',
                title: 'Nobel Laureate, Physicist',
                commentary: "This is my personal motto. Full transparency - Frank Wilczek himself actually got this phrase from a fortune cookie. Yet however humble or lofty its author, I've found it to be a profound truth and a constant source of inspiration through difficult moments. During those times in which I've endeavored to educate myself outside of any formal academic program, it's quieted my self- doubts with the promise that, even while stumbling and finding my own way to push past my current limits, I would still gain from these efforts in direct proportion to how much I put in.",
                divider: {
                    classes: 'mb-4 mt-2'
                }
            },
            {
                quote: <span className="text-wrap rocky" >"Happy is the man who can recognize, in the work of today, a connected portion of the work of life."</span>,
                author: 'James Clerk Maxwell',
                title: 'Physicist',
                commentary: "J.C.M. was a physicist reknowned for formulating the electromagnetic theory of light. While this saying of his may not be quite as paradigm altering, nonetheless it is one to which I frequently find myself returning. In those moments of satisfaction upon solving some problem or seeing some project come to fruition, these words remind me to always draw the link from this success to those of mine which have come before, and then to imagine those achievements still to come and the bigger aspiration under construction. On those days where my usual degree of focus is proving elusive, the ability to locate my present endeavor within the broader context of my long term goals helps me to tap into my perserverance and dig a little deeper. ",
                divider: {
                    classes: 'mb-4 mt-2'
                }
            },
            {
                quote: <span className="text-wrap rocky" >"Blood, sweat, and tears will get you there - but Joy will take you further."</span>,
                author: 'Unknown',
                title: 'Whiskey Commercial',
                commentary: "I came across this pearl at a point in my life when I was wrestling with the decision of whether to chart a course of independent study in computer science or instead to invest my time and energy following a more conventional and traditional career path. I didn't know it then, but there is something uniquely powerful that gets unlocked inside us when we undertake work which we find intrinsically rewarding and enjoy for its own sake. Nor could I have possibly forseen just how much assistance, guidance, and encouragement I'd encounter along my 'independent' way. Sometimes, inspiration comes from where you'd least expect it, even a cheesy whiskey commercial tagline."
            },
            // {
            // PAIN IN THE ASS WITH SPACING
            //     quote: <span className="text-wrap rocky" >
            //         <span>"I had to learn my stupidities for myself. I thought that once an angry God poured molten fire from a crucible to destroy or to purify his little handiwork of mud. I thought I had inheritied both the scars of the fire and the impurities which made the fire necessary... Maybe you'll come to know that every person in every generation is re-fired."</span>
            //         <p className="my-0" style={{ textIndent: '2.5em' }}>Holding his delicate teacup once more up to the light, he pondered "Would any artisan, even in their old age, ever lose that hunger to craft something like the perfect cup? Porcelain so fine as to nearly be pierced by the light, yet undeniable and solid. All impurities burned out and ready for a glorious flux, and for that - more fire. And then, either the slag heap or, perhaps what no one in the world ever quite gives up - perfection."</p>
            //         <span className="d-inline-block" style={{ textIndent: '2.5em' }}>He drained his cup and said loudly, "Listen to me. Can you think that whatever made us would ever stop trying?"</span>
            //     </span>,
            //     author: 'John Steinbeck',
            //     title: 'East of Eden',
            //     commentary: "Rather than imposing my personal interpretation, for this I think I'll simply let you arrive at your own. "
            // },
        ]
    }, [])

    return (
        <div className="p-3 avenir">
            {quotes.map((q, i) => {
                return (
                    // <li key={i} style={{listStyle: 'none'}}>
                    <QuoteBlock {...q} key={i}> </QuoteBlock>
                    //    </li>
                )
            })}
        </div>
    )
}

export function Influences() {

    return (
        <ul className="pt-md-0">
            <li><span style={{ color: 'var(--spark)' }}>Under Construction </span>still. </li>
        </ul>
    )
}

export function Ambitions() {
    return (
        <>
            <p className="mb-1">◇ <span className="avenir spark text-decoration-underline">Underway</span></p>
            <ul>
                <li>Finish refining my game application Tesseract to the point it's ready for distribution</li>
                <li>Complete course in intermediate level Algorithms and Data Structures</li>
            </ul>
            <p className="mb-1">◇ <span className="avenir spark text-decoration-underline">Near Future</span></p>
            <ul>
                <li>Read book(s) on tech-focused entrepreneurship and publishing applications</li>
                <li>Take my game application through process of publication and distribution on app stores</li>
                <li>Land my first job in the industry as a professional developer</li>
                <li>Take courses in introductory cybersecurity and learn best practices to incorporate</li>
                <li>Learn Python</li>
                <li>Learn SQL</li>
            </ul>
            <p className="mb-1">◇ <span className="avenir spark text-decoration-underline">Horizons</span></p>
            <ul>
                <li>Earn Bachelor's in Comuter Science with focus on Machine Learning and Data Science</li>
                <li>Launch career as a Machine Learning engineer. </li>
            </ul>
        </>
    )
}

export function Persona() {
    return (
        <ul className="pt-md-0">
            <li>I am a huge fan of Science Fiction literature. My favorite series would have to be
                <ul className="my-3">
                    <li>
                        <span style={{ color: 'var(--spark', textDecoration: 'underline' }}>The Suneater</span>, by Christopher Ruocchio
                    </li>
                    <li>
                        <span style={{ color: 'var(--spark', textDecoration: 'underline' }}>The Expanse</span>, by James S.A. Corey
                    </li>
                    <li>
                        <span style={{ color: 'var(--spark', textDecoration: 'underline' }}>Red Rising</span>, by Pierce Brown
                    </li>
                </ul>
            </li>
            <li className="my-2">I'm also really into American style football, and I follow Notre Dame at the collegiate level, and the Detroit Lions in the NFL. </li>
            <li className="my-2">I like to play pick-up basketball and ultimate frisbee when the weather is nice. </li>
            <li className="my-2">I listen to a lot of electronic music while I'm working or exercising, but I'll mix in some alternative and folk for those times I need something a little more mellow. </li>
            <li className="my-2">I'm not much of a craftsman, but I did get pretty good at crochet back during the covid-19 years. Or my friends/family were too polite to tell me how uncomfortable my projects were to wear... </li>
        </ul>
    )
}


export const sections = [
    {
        header: {
            headText: "My Statement",
            icon: 'file-signature',
            w0: 86,
            h0: 77,
        },
        id: 'statement',
        href: '#statement',
        Element: PersonalStatement,
    },
    {
        header: {
            headText: "Inspiration",
            icon: 'compass',
            w0: 82,
            h0: 224,
        },
        id: 'inspiration',
        href: '#inspiration',
        Element: Inspiration,
    },
    {
        header: {
            headText: "Ambitions",
            icon: 'mountain',
            w0: 33,
            h0: 122,
        },
        id: 'ambition',
        href: '#ambition',
        Element: Ambitions,
    },
    {
        header: {
            headText: "Influences",
            icon: 'people-arrows',
            w0: 11,
            h0: 167,
        },
        id: 'influences',
        href: '#influences',
        Element: Influences,
    },
    {
        header: {
            headText: "Persona",
            icon: 'heartbeat',
            w0: 56,
            h0: 30,
        },
        id: 'persona',
        href: '#persona',
        Element: Persona,
    }
]

