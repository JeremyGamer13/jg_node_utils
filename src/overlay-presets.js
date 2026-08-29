const crypto = require("node:crypto");

const presets = {
    // videos
    "21": () => ({
        name: "21",
        short: "21",
        description: "whats 9 + 10",
        endpoint: "/api/video",
        content: {
            speed: 1,
            path: "21.webm",
        },
    }),
    "41": () => ({
        name: "41",
        short: "41",
        description: "Unc still got it 😂",
        endpoint: "/api/video",
        content: {
            speed: 1,
            path: "41.webm",
        },
    }),
    "61": () => ({
        name: "61",
        short: "61",
        description: "ts so niche",
        endpoint: "/api/video",
        content: {
            speed: 1,
            path: "61.webm",
        },
    }),
    "67": () => ({
        name: "67",
        short: "67",
        description: "Our brains are COOKED 😭",
        endpoint: "/api/video",
        content: {
            speed: 1,
            path: "67.webm",
        },
    }),
    "beam1": () => ({
        name: "beam1",
        short: "beam",
        description: "dual fire beams (tuff)",
        endpoint: "/api/video",
        content: {
            speed: 1,
            path: "capcut/beam/beam1.webm",
        },
    }),
    "beam2": () => ({
        name: "beam2",
        short: "beam2",
        description: "beam explosion (extra tuff",
        endpoint: "/api/video",
        content: {
            speed: 1,
            path: "capcut/beam/beam2.webm",
        },
    }),
    "beam3": () => ({
        name: "beam3",
        short: "beam3",
        description: "dual pink lasers that converge (cute tuff)",
        endpoint: "/api/video",
        content: {
            speed: 1.5,
            path: "capcut/beam/beam3.webm",
        },
    }),
    "beam4": () => ({
        name: "beam4",
        short: "beam4",
        description: "dual fire beams that rotate (elite tuff)",
        endpoint: "/api/video",
        content: {
            speed: 1,
            path: "capcut/beam/beam4.webm",
        },
    }),
    "beam5": () => ({
        name: "beam5",
        short: "beam5",
        description: "dual PINK fire beams that rotate (cute tuff again)",
        endpoint: "/api/video",
        content: {
            speed: 1,
            path: "capcut/beam/beam5.webm",
        },
    }),
    "beam6": () => ({
        name: "beam6",
        short: "beam6",
        description: "center laser that slices left to right (omega tuff)",
        endpoint: "/api/video",
        content: {
            speed: 1,
            path: "capcut/beam/beam6.webm",
        },
    }),
    "blood": () => ({
        name: "blood",
        short: "blood",
        description: "ooooouuuuuch",
        endpoint: "/api/video",
        content: {
            speed: 1,
            path: "blood.webm",
        },
    }),
    "bonnie": () => ({
        name: "bonnie",
        short: "bonnie",
        description: "spooky man",
        endpoint: "/api/video",
        content: {
            speed: 1.4,
            path: "bonnie.webm",
        },
    }),
    "foxy": () => ({
        name: "foxy",
        short: "foxy",
        description: "rrahahh",
        endpoint: "/api/video",
        content: {
            speed: 1.4,
            path: "foxy.webm",
        },
    }),
    "goldenfreddy": () => ({
        name: "goldenfreddy",
        short: "gfreddy",
        description: "wass that the bite of 87",
        endpoint: "/api/video",
        content: {
            speed: 1.4,
            path: "gfreddy.webm",
        },
    }),
    "puppet": () => ({
        name: "puppet",
        short: "puppet",
        description: "wind the music box bitch",
        endpoint: "/api/video",
        content: {
            speed: 1.4,
            path: "puppet.webm",
        },
    }),
    "bsod": () => ({
        name: "bsod",
        short: "bsod",
        description: "your computer has virus",
        endpoint: "/api/video",
        content: {
            speed: 1,
            path: "bsod.webm",
        },
    }),
    "burger": () => ({
        name: "burger",
        short: "burger",
        description: "Burger. Evan Burger.",
        endpoint: "/api/video",
        content: {
            speed: 1,
            path: "burger.webm",
        },
    }),
    "car": () => ({
        name: "car",
        short: "car",
        description: "oops! teehee~ parallel parking is sow hard >w<",
        endpoint: "/api/video",
        content: {
            speed: 1.5,
            path: "carcrash.webm",
        },
    }),
    "cinema": () => ({
        name: "cinema",
        short: "cinema",
        description: "ABSOLUTE CINEMA",
        endpoint: "/api/video",
        content: {
            speed: 1.25,
            path: "cinema.webm",
        },
    }),
    "friendinsideme": () => ({
        name: "friendinsideme",
        short: "friend",
        description: "you have alerted the friend",
        endpoint: "/api/video",
        content: {
            speed: 1,
            path: "friendinsideme.webm",
        },
    }),
    "lowtiergod": () => ({
        name: "lowtiergod",
        short: "ltg",
        description: "you should be very kind to yourself, NOW!",
        endpoint: "/api/video",
        content: {
            speed: 1.25,
            path: "thunder.webm",
        },
    }),
    "true": () => ({
        name: "true",
        short: "true",
        description: "True...",
        endpoint: "/api/video",
        content: {
            speed: 1.25,
            path: "true.webm",
        },
    }),
    "cityboy": () => ({
        name: "cityboy",
        short: "cityboy",
        description: "we can just forget this was a trend",
        endpoint: "/api/video",
        content: {
            speed: 1,
            path: "cityboy.webm",
        },
    }),
    "coins": () => ({
        name: "coins",
        short: "coins",
        description: "AHAR MATEY THE TREASURE",
        endpoint: "/api/video",
        content: {
            speed: 1,
            path: "coins.webm",
        },
    }),
    "cooltransition": () => ({
        name: "cooltransition",
        short: "ct",
        description: "cool transition",
        endpoint: "/api/video",
        content: {
            speed: 1,
            path: "cooltransition.webm",
        },
    }),
    "correct": () => ({
        name: "correct",
        short: "correct",
        description: "Yes!",
        endpoint: "/api/video",
        content: {
            speed: 1,
            path: "correct.webm",
        },
    }),
    "incorrect": () => ({
        name: "incorrect",
        short: "incorrect",
        description: "Not Yes!",
        endpoint: "/api/video",
        content: {
            speed: 1,
            path: "incorrect.webm",
        },
    }),
    "dan": () => ({
        name: "dan",
        short: "dan",
        description: "AAAAAAAAAAAAAAAAAAAAAA",
        endpoint: "/api/video",
        content: {
            speed: 1.5,
            path: "dan.webm",
        },
    }),
    "donate": () => ({
        name: "donate",
        short: "donate",
        description: "thanks for the 100000000 billion bits",
        endpoint: "/api/video",
        content: {
            speed: 1,
            path: "donate.webm",
        },
    }),
    "elephant": () => ({
        name: "elephant",
        short: "elephant",
        description: "i looove elephant green screen effect",
        endpoint: "/api/video",
        content: {
            speed: 1,
            path: "elephant.webm",
        },
    }),
    "excusemesir": () => ({
        name: "excusemesir",
        short: "excusemesir",
        description: "there must be someone you've confused me for",
        endpoint: "/api/video",
        content: {
            speed: 1,
            path: "excusemesir.webm",
        },
    }),
    "explode": () => ({
        name: "explode",
        short: "explode",
        description: "boom",
        endpoint: "/api/video",
        content: {
            speed: 1.5,
            path: "explosion.webm",
        },
    }),
    "freakbob": () => ({
        name: "freakbob",
        short: "fb",
        description: "freakbob",
        endpoint: "/api/video",
        content: {
            speed: 1,
            path: "freakbob.webm",
        },
    }),
    "freegreen": () => ({
        name: "freegreen",
        short: "freegreen",
        description: "This is Free Green HD.",
        endpoint: "/api/video",
        content: {
            speed: 1,
            path: "freegreen.webm",
        },
    }),
    "glass": () => ({
        name: "glass",
        short: "glass",
        description: "man im gonna break my monitor i swear!",
        endpoint: "/api/video",
        content: {
            speed: 1,
            path: "glass.webm",
        },
    }),
    "glassfullscreen": () => ({
        name: "glassfullscreen",
        short: "glassfull",
        description: "fard",
        endpoint: "/api/video",
        content: {
            speed: 1,
            path: "glassfull.webm",
        },
    }),
    "hearts": () => ({
        name: "hearts",
        short: "hearts",
        description: "i loooove",
        endpoint: "/api/video",
        content: {
            speed: 1,
            path: "hearts.webm",
        },
    }),
    "holeinmyshoes": () => ({
        name: "holeinmyshoes",
        short: "hole",
        description: "I have a hole in my shoes",
        endpoint: "/api/video",
        content: {
            speed: 1,
            path: "holeinmyshoes.webm",
        },
    }),
    "pairofshoes": () => ({
        name: "pairofshoes",
        short: "shoes",
        description: "Where's the parachute?",
        endpoint: "/api/video",
        content: {
            speed: 1,
            path: "pairofshoes.webm",
        },
    }),
    "hush": () => ({
        name: "hush",
        short: "hush",
        description: "It's hard to breathe.. but that's alright 😈",
        endpoint: "/api/video",
        content: {
            speed: 1,
            path: "hush.webm",
        },
    }),
    "jackpot": () => ({
        name: "jackpot",
        short: "jackpot",
        description: "hold up! wait! i just hit the jackpoooooooooot!",
        endpoint: "/api/video",
        content: {
            speed: 1,
            path: "jackpot.webm",
        },
    }),
    "jockey": () => ({
        name: "jockey",
        short: "jockey",
        description: "Chicken Jockey 🥀",
        endpoint: "/api/video",
        content: {
            speed: 1.25,
            path: "jockey.webm",
        },
    }),
    "lightning": () => ({
        name: "lightning",
        short: "lightning",
        description: "aaah lighting sotorm",
        endpoint: "/api/video",
        content: {
            speed: 1,
            path: "capcut/lightning.webm",
        },
    }),
    "lostmedia": () => ({
        name: "lostmedia",
        short: "lost",
        description: "You Found Lost Media!",
        endpoint: "/api/video",
        content: {
            speed: 1,
            path: "lostmedia.webm",
        },
    }),
    "problematicmedia": () => ({
        name: "problematicmedia",
        short: "problematic",
        description: "It's PROBLEMATIC MEDIA...",
        endpoint: "/api/video",
        content: {
            speed: 1,
            path: "problematicmedia.webm",
        },
    }),
    "malwarebytes": () => ({
        name: "malwarebytes",
        short: "malwarebytes",
        description: "yo you got new downloads bro",
        endpoint: "/api/video",
        content: {
            speed: 1,
            path: "malwarebytes.webm",
        },
    }),
    "markiplier": () => ({
        name: "markiplier",
        short: "mark",
        description: "hello everybody my name is markiplier",
        endpoint: "/api/video",
        content: {
            speed: 1.5,
            path: "markiplier.webm",
        },
    }),
    "missile": () => ({
        name: "missile",
        short: "missile",
        description: "bomb him",
        endpoint: "/api/video",
        content: {
            speed: 1.5,
            path: "missile.webm",
        },
    }),
    "money": () => ({
        name: "money",
        short: "money",
        description: "money money money",
        endpoint: "/api/video",
        content: {
            speed: 1,
            path: "moneyrain.webm",
        },
    }),
    "mustard": () => ({
        name: "mustard",
        short: "mustard",
        description: "Then What the fuck is",
        endpoint: "/api/video",
        content: {
            speed: 1,
            path: "mustard.webm",
        },
    }),
    "neighbor": () => ({
        name: "neighbor",
        short: "neighbor",
        description: "Make sure to like and subscribe",
        endpoint: "/api/video",
        content: {
            speed: 1.2,
            path: "neighbor.webm",
        },
    }),
    "unneighbor": () => ({
        name: "unneighbor",
        short: "unneighbor",
        description: "Make sure to not like and not subscribe",
        endpoint: "/api/video",
        content: {
            speed: 1.5,
            path: "unneighbor.webm",
        },
    }),
    "yourneighbor": () => ({
        name: "yourneighbor",
        short: "yourneighbor",
        description: "HELLO! I'm your neighbor, GOODBYE! I'll see you later,",
        endpoint: "/api/video",
        content: {
            speed: 1,
            path: "yourneighbor.webm",
        },
    }),
    "objection": () => ({
        name: "objection",
        short: "objection",
        description: "your honor, how could it have been a hate crime if he was enjoying it",
        endpoint: "/api/video",
        content: {
            speed: 1,
            path: "objection.webm",
        },
    }),
    "holdit": () => ({
        name: "holdit",
        short: "holdit",
        description: "hold it now",
        endpoint: "/api/video",
        content: {
            speed: 1,
            path: "holdit.webm",
        },
    }),
    "takethat": () => ({
        name: "takethat",
        short: "takethat",
        description: "insert funny comment here",
        endpoint: "/api/video",
        content: {
            speed: 1,
            path: "takethat.webm",
        },
    }),
    "plane": () => ({
        name: "plane",
        short: "plane",
        description: "oops teehee i crashed the plane :3",
        endpoint: "/api/video",
        content: {
            speed: 1.5,
            path: "plane2.webm",
        },
    }),
    "pleaserotate": () => ({
        name: "pleaserotate",
        short: "pleaserotate",
        description: "Please Rotate Your Phone",
        endpoint: "/api/video",
        content: {
            speed: 1,
            path: "pleaserotate.webm",
        },
    }),
    "popper": () => ({
        name: "popper",
        short: "popper",
        description: "yaaaaay",
        endpoint: "/api/video",
        content: {
            speed: 1.5,
            path: "popper.webm",
        },
    }),
    "quickscope": () => ({
        name: "quickscope",
        short: "quickscope",
        description: "this was so tuff back in the day",
        endpoint: "/api/video",
        content: {
            speed: 1,
            path: "quickscope.webm",
        },
    }),
    "rah": () => ({
        name: "rah",
        short: "rah",
        description: "eye of rah",
        endpoint: "/api/video",
        content: {
            speed: 1,
            path: "eyeofrah.webm",
        },
    }),
    "rahh": () => ({
        name: "rahh",
        short: "rahh",
        description: "RAAAAHHH ⚔️🛡️",
        endpoint: "/api/video",
        content: {
            speed: 2,
            path: "rahh.webm",
        },
    }),
    "roach": () => ({
        name: "roach",
        short: "roach",
        description: "weeew",
        endpoint: "/api/video",
        content: {
            speed: 1,
            path: "roach.webm",
        },
    }),
    "shockwave": () => ({
        name: "shockwave",
        short: "shockwave",
        description: "boosh",
        endpoint: "/api/video",
        content: {
            speed: 2,
            path: "capcut/shockwave.webm",
        },
    }),
    "skeleton": () => ({
        name: "skeleton",
        short: "skeleton",
        description: "did you see that?",
        endpoint: "/api/video",
        content: {
            speed: 1.65,
            path: "skeleton.webm",
        },
    }),
    "spamton": () => ({
        name: "spamton",
        short: "spamton",
        description: "HEY KRIS IM [[Marketing]] ON THE @!#$ DESKTOP!!",
        endpoint: "/api/video",
        content: {
            speed: 1,
            path: "spamton.webm",
        },
    }),
    "speedkai": () => ({
        name: "speedkai",
        short: "speedkai",
        description: "multimillionaires btw",
        endpoint: "/api/video",
        content: {
            speed: 1,
            path: "speedkai.webm",
        },
    }),
    "swoon": () => ({
        name: "swoon",
        short: "swoon",
        description: "when it turns night time:",
        endpoint: "/api/video",
        content: {
            speed: 1,
            path: "swoon.webm",
        },
    }),
    "ted2": () => ({
        name: "ted2",
        short: "ted2",
        description: "NOW YOU'RE NEVER GONNA POOP AGAIN",
        endpoint: "/api/video",
        content: {
            speed: 1,
            path: "ted2.webm",
        },
    }),
    "tomato": () => ({
        name: "tomato",
        short: "tomato",
        description: "boo get off the stage",
        endpoint: "/api/video",
        content: {
            speed: 1,
            path: "tomato.webm",
        },
    }),
    "toolong": () => ({
        name: "toolong",
        short: "toolong",
        description: "YOUR TAKING TOO LONG",
        endpoint: "/api/video",
        content: {
            speed: 1,
            path: "toolong.webm",
        },
    }),
    "your": () => ({
        name: "your",
        short: "your",
        description: "YOUR",
        endpoint: "/api/video",
        content: {
            speed: 1,
            path: "your.webm",
        },
    }),
    "underlime": () => ({
        name: "underlime",
        short: "underlime",
        description: "I love underlime slopper",
        endpoint: "/api/video",
        content: {
            speed: 1,
            path: "underlime.webm",
        },
    }),
    "wand": () => ({
        name: "wand",
        short: "wand",
        description: "ooom agic",
        endpoint: "/api/video",
        content: {
            speed: 1.55,
            path: "capcut/wand.webm",
        },
    }),
    "whatthefuckareyoudoing": () => ({
        name: "whatthefuckareyoudoing",
        short: "doing",
        description: "what the fuck are you doing",
        endpoint: "/api/video",
        content: {
            speed: 1,
            path: "whatthefuckareyoudoing.webm",
        },
    }),
    "wspeed": () => ({
        name: "wspeed",
        short: "wspeed",
        description: "W Speed ❤️",
        endpoint: "/api/video",
        content: {
            speed: 1.5,
            path: "wspeed.webm",
        },
    }),
    "yarayara": () => ({
        name: "yarayara",
        short: "yarayara",
        description: "Aura moment 😈",
        endpoint: "/api/video",
        content: {
            speed: 1,
            path: "yarayara.webm",
        },
    }),

    // more content
    "scream": () => ({
        name: "scream",
        short: "scream",
        description: "uuahhhh",
        endpoint: "/api/video",
        content: {
            speed: 1,
            path: "scream.webm",
            type: "fullscreen-with-screenshot",
            volume: 0.2,
            x: 0,
            y: 23.05,
            width: 64,
            height: 76.95,
        },
    }),

    // scenes
    "coinflip": () => {
        // NOTE: randomInt max is not inclusive
        const isHeads = crypto.randomInt(1, 2 + 1) === 1;
        const containerStyle = { width: "25%", height: "45%", bottom: "0%", right: "0%" };
        return {
            name: "coinflip",
            short: "coinflip",
            description: "a fair 2-sided coinflip",
            endpoint: "/api/scene",
            content: {
                // assets
                // NOTE: There is no `wait` event, so we make a buffer dice6 but sped up so it ends early and we can use that to show the coin result
                assetcontainer1: "object",
                assetcontainer2: "object",
                assetvideo: "video",
                assetaudio: "audio",
                assettext: "text",
                assetbuffer: "video",
                // paths
                pathvideo: `coinflip/coinflip_${isHeads ? "heads" : "tails"}.webm`,
                pathaudio: `coinflip/flip.wav`,
                pathbuffer: `dice/dice6.webm`,
                // content
                contcontainer1: "video",
                contcontainer2: "text",
                conttext: isHeads ? "Heads" : "Tails",
                // props
                propvideo: JSON.stringify({
                    playbackRate: 1.3,
                    onendedend: true
                }),
                propaudio: JSON.stringify({
                    playbackRate: 1,
                    volume: 0.5,
                    onendeddestroy: "audio"
                }),
                proptext: JSON.stringify({
                    onloadhide: "text",
                }),
                propbuffer: JSON.stringify({
                    playbackRate: 2.7,
                    onendedshow: "text"
                }),
                // style
                stylecontainer1: JSON.stringify(containerStyle),
                stylecontainer2: JSON.stringify(containerStyle),
                stylevideo: JSON.stringify({
                    width: "100%",
                    height: "100%",
                    left: "0%",
                    top: "0%",
                    objectFit: "fill",
                }),
                stylebuffer: JSON.stringify({ display: "none" }),
                styletext: JSON.stringify({
                    width: "50%",
                    height: "calc(64px + 16px)",
                    left: "calc(50% - (50% / 2))",
                    top: "calc(75% - 48px)",
                    boxShadow: "0px 0px 16px black",
                    backgroundColor: "#00000099",
                    color: "white",
                    textAlign: "center",
                    fontSize: "64px",
                    fontWeight: "bold"
                }),
            },
        }
    },
    "dice6": () => {
        // NOTE: randomInt max is not inclusive
        const randomNum = crypto.randomInt(1, 6 + 1);
        const containerStyle = { width: "45%", height: "45%", bottom: "0%", right: "0%" };
        return {
            name: "dice6",
            short: "d6",
            description: "a fair 6-sided die",
            endpoint: "/api/scene",
            content: {
                // assets
                // NOTE: There is no `wait` event, so we make a buffer dice6 but sped up so it ends early and we can use that to show the dice value
                assetcontainer1: "object",
                assetcontainer2: "object",
                assetvideo: "video",
                assetaudio: "audio",
                assettext: "text",
                assetbuffer: "video",
                // paths
                pathvideo: `dice/dice6.webm`,
                pathaudio: `dice/roll.wav`,
                pathbuffer: `dice/dice6.webm`,
                // content
                contcontainer1: "video",
                contcontainer2: "text",
                conttext: String(randomNum),
                // props
                propvideo: JSON.stringify({
                    playbackRate: 1.3,
                    onendedend: true
                }),
                propaudio: JSON.stringify({
                    playbackRate: 1,
                    volume: 0.5,
                    onendeddestroy: "audio"
                }),
                proptext: JSON.stringify({
                    onloadhide: "text",
                }),
                propbuffer: JSON.stringify({
                    playbackRate: 3,
                    onendedshow: "text"
                }),
                // style
                stylecontainer1: JSON.stringify(containerStyle),
                stylecontainer2: JSON.stringify(containerStyle),
                stylevideo: JSON.stringify({
                    width: "100%",
                    height: "100%",
                    left: "0%",
                    top: "0%",
                    objectFit: "fill",
                }),
                stylebuffer: JSON.stringify({ display: "none" }),
                styletext: JSON.stringify({
                    width: "20%",
                    height: "calc(96px + 32px)",
                    left: "calc(50% - (20% / 2))",
                    top: "calc(50% - 48px)",
                    boxShadow: "0px 0px 16px black",
                    backgroundColor: "#00000099",
                    color: "white",
                    textAlign: "center",
                    fontSize: "96px",
                    fontWeight: "bold"
                }),
            },
        }
    },
    "dice20": () => {
        // NOTE: randomInt max is not inclusive
        const randomNum = crypto.randomInt(1, 20 + 1);
        const containerStyle = { width: "45%", height: "45%", bottom: "0%", right: "0%" };
        return {
            name: "dice20",
            short: "d20",
            description: "a fair 20-sided die to get som nat-20s on",
            endpoint: "/api/scene",
            content: {
                // assets
                // NOTE: There is no `wait` event, so we make a buffer dice6 but sped up so it ends early and we can use that to show the dice value
                assetcontainer1: "object",
                assetcontainer2: "object",
                assetvideo: "video",
                assetaudio: "audio",
                assettext: "text",
                assetbuffer: "video",
                // paths
                pathvideo: `dice/dice20.webm`,
                pathaudio: `dice/roll.wav`,
                pathbuffer: `dice/dice6.webm`,
                // content
                contcontainer1: "video",
                contcontainer2: "text",
                conttext: String(randomNum),
                // props
                propvideo: JSON.stringify({
                    playbackRate: 1.3,
                    onendedend: true
                }),
                propaudio: JSON.stringify({
                    playbackRate: 1,
                    volume: 0.5,
                    onendeddestroy: "audio"
                }),
                proptext: JSON.stringify({
                    onloadhide: "text",
                }),
                propbuffer: JSON.stringify({
                    playbackRate: 3,
                    onendedshow: "text"
                }),
                // style
                stylecontainer1: JSON.stringify(containerStyle),
                stylecontainer2: JSON.stringify(containerStyle),
                stylevideo: JSON.stringify({
                    width: "100%",
                    height: "100%",
                    left: "0%",
                    top: "0%",
                    objectFit: "fill",
                }),
                stylebuffer: JSON.stringify({ display: "none" }),
                styletext: JSON.stringify({
                    width: "20%",
                    height: "calc(96px + 32px)",
                    left: "calc(50% - (20% / 2))",
                    top: "calc(50% - 48px)",
                    boxShadow: "0px 0px 16px black",
                    backgroundColor: "#00000099",
                    color: "white",
                    textAlign: "center",
                    fontSize: "96px",
                    fontWeight: "bold"
                }),
            },
        }
    },
    "canny": () => {
        const stages = [
            "stage1",
            "stage2",
            "stage3",
            "stage4",
            "stage5",
            "stage6",
            "stage7",
            "stage8",
        ];
        const stage = stages[Math.round(Math.random() * (stages.length - 1))];
        const ssStyle = { top: "20%", left: "30%", width: "70%", height: "80%" };
        return {
            name: "canny",
            short: "canny",
            description: "POV: Your computer has Garry's Mod installed",
            endpoint: "/api/scene",
            content: {
                // assets
                assetsound: "audio",
                assetpov: "image",
                assetface: "image",
                assetscreenshot: "screenshot",
                // paths
                pathsound: `canny/${stage}.mp3`,
                pathpov: `pov.png`,
                pathface: `canny/${stage}.png`,
                // props
                propsound: JSON.stringify({
                    playbackRate: 1.2,
                    onendedend: true,
                    preservesPitch: true
                }),
                // style
                stylepov: JSON.stringify({ width: "100%", height: "20%" }),
                styleface: JSON.stringify({ top: "20%", width: "30%", height: "80%" }),
                stylescreenshot: JSON.stringify(ssStyle),
            },
        }
    },
    "uncanny": () => {
        const stages = [
            "stage1",
            "stage2",
            "stage3",
            "stage4",
        ];
        const stage = stages[Math.round(Math.random() * (stages.length - 1))];
        const ssStyle = { top: "20%", left: "30%", width: "70%", height: "80%" };
        if (stage === "stage3") {
            ssStyle.filter = "sepia(50%) contrast(150%)";
        }
        if (stage === "stage4") {
            ssStyle.filter = "sepia(70%) brightness(70%) contrast(200%)";
        }
        return {
            name: "uncanny",
            short: "uncanny",
            description: "POV: Your computer has virus",
            endpoint: "/api/scene",
            content: {
                // assets
                assetsound: "audio",
                assetpov: "image",
                assetface: "image",
                assetscreenshot: "screenshot",
                // paths
                pathsound: `uncanny/${stage}.mp3`,
                pathpov: `pov.png`,
                pathface: `uncanny/${stage}.png`,
                // props
                propsound: JSON.stringify({
                    playbackRate: 1.2,
                    onendedend: true,
                    preservesPitch: true
                }),
                // style
                stylepov: JSON.stringify({ width: "100%", height: "20%" }),
                styleface: JSON.stringify({ top: "20%", width: "30%", height: "80%" }),
                stylescreenshot: JSON.stringify(ssStyle),
            },
        }
    },
    "clickthebart": () => ({
        name: "clickthebart",
        short: "bart",
        description: "Click the bart",
        endpoint: "/api/scene",
        content: {
            // assets
            assetscreenshot: "screenshot",
            assetvideo: "video",
            // paths
            pathvideo: "clickthebart.webm",
            // props
            propvideo: JSON.stringify({
                playbackRate: 1,
                onendedend: true
            }),
            // style
            stylescreenshot: JSON.stringify({ width: "100%", height: "100%" }),
            stylevideo: JSON.stringify({ width: "100%", height: "100%" }),
        },
    }),
    "loopingtherooms": () => {
        const style = { width: "23%", height: "100%", objectFit: "fill" };
        const right = Math.random() > 0.5;
        if (!right) {
            style.left = (Math.random() * 50) + "%";
        } else {
            style.right = (Math.random() * 50) + "%";
        }
        return {
            name: "loopingtherooms",
            short: "looping",
            description: "looping looping looping looping looping all the rooms",
            endpoint: "/api/scene",
            content: {
                // assets
                assetscreenshot01: "screenshot",
                assetscreenshot02: "screenshot",
                assetscreenshot03: "screenshot",
                assetscreenshot04: "screenshot",
                assetscreenshot05: "screenshot",
                assetscreenshot06: "screenshot",
                assetscreenshot07: "screenshot",
                assetscreenshot08: "screenshot",
                assetscreenshot09: "screenshot",
                assetscreenshot10: "screenshot",
                assetscreenshot11: "screenshot",
                assetscreenshot12: "screenshot",
                assetscreenshot13: "screenshot",
                assetscreenshot14: "screenshot",
                assetscreenshot15: "screenshot",
                assetscreenshot16: "screenshot",
                assetaudio: "audio",
                assetbufferst: "audio",
                assetbuffer01: "audio",
                assetbuffer02: "audio",
                assetbuffer03: "audio",
                assetbuffer04: "audio",
                assetbuffer05: "audio",
                assetbuffer06: "audio",
                assetbuffer07: "audio",
                assetbuffer08: "audio",
                assetbuffer09: "audio",
                assetbuffer10: "audio",
                assetbuffer11: "audio",
                assetbuffer12: "audio",
                assetbuffer13: "audio",
                assetbuffer14: "audio",
                assetbuffer15: "audio",
                assetbuffer16: "audio",
                // paths
                pathaudio:    "loopingtherooms/music.ogg",
                pathbufferst: "loopingtherooms/beat.ogg",
                pathbuffer01: "loopingtherooms/beat.ogg",
                pathbuffer02: "loopingtherooms/beat.ogg",
                pathbuffer03: "loopingtherooms/beat.ogg",
                pathbuffer04: "loopingtherooms/beat.ogg",
                pathbuffer05: "loopingtherooms/beat.ogg",
                pathbuffer06: "loopingtherooms/beat.ogg",
                pathbuffer07: "loopingtherooms/beat.ogg",
                pathbuffer08: "loopingtherooms/beat.ogg",
                pathbuffer09: "loopingtherooms/beat.ogg",
                pathbuffer10: "loopingtherooms/beat.ogg",
                pathbuffer11: "loopingtherooms/beat.ogg",
                pathbuffer12: "loopingtherooms/beat.ogg",
                pathbuffer13: "loopingtherooms/beat.ogg",
                pathbuffer14: "loopingtherooms/beat.ogg",
                pathbuffer15: "loopingtherooms/beat.ogg",
                pathbuffer16: "loopingtherooms/beat.ogg",
                // props
                propaudio: JSON.stringify({
                    playbackRate: 1,
                    volume: 0.3,
                    onendedend: true
                }),
                propbufferst: JSON.stringify({                     preload: true, autoplay: true , paused: false, onendedshow: "screenshot01", onendedunpause: "buffer01" }),
                propbuffer01: JSON.stringify({ playbackRate: 1.06, preload: true, autoplay: false, paused: true , onendedshow: "screenshot02", onendedunpause: "buffer02" }),
                propbuffer02: JSON.stringify({ playbackRate: 1.06, preload: true, autoplay: false, paused: true , onendedshow: "screenshot03", onendedunpause: "buffer03" }),
                propbuffer03: JSON.stringify({ playbackRate: 1.06, preload: true, autoplay: false, paused: true , onendedshow: "screenshot04", onendedunpause: "buffer04" }),
                propbuffer04: JSON.stringify({ playbackRate: 1.06, preload: true, autoplay: false, paused: true , onendedshow: "screenshot05", onendedunpause: "buffer05" }),
                propbuffer05: JSON.stringify({ playbackRate: 1.06, preload: true, autoplay: false, paused: true , onendedshow: "screenshot06", onendedunpause: "buffer06" }),
                propbuffer06: JSON.stringify({ playbackRate: 1.06, preload: true, autoplay: false, paused: true , onendedshow: "screenshot07", onendedunpause: "buffer07" }),
                propbuffer07: JSON.stringify({ playbackRate: 1.06, preload: true, autoplay: false, paused: true , onendedshow: "screenshot08", onendedunpause: "buffer08" }),
                propbuffer08: JSON.stringify({ playbackRate: 1.06, preload: true, autoplay: false, paused: true , onendedshow: "screenshot09", onendedunpause: "buffer09" }),
                propbuffer09: JSON.stringify({ playbackRate: 1.06, preload: true, autoplay: false, paused: true , onendedshow: "screenshot10", onendedunpause: "buffer10" }),
                propbuffer10: JSON.stringify({ playbackRate: 1.06, preload: true, autoplay: false, paused: true , onendedshow: "screenshot11", onendedunpause: "buffer11" }),
                propbuffer11: JSON.stringify({ playbackRate: 1.06, preload: true, autoplay: false, paused: true , onendedshow: "screenshot12", onendedunpause: "buffer12" }),
                propbuffer12: JSON.stringify({ playbackRate: 1.06, preload: true, autoplay: false, paused: true , onendedshow: "screenshot13", onendedunpause: "buffer13" }),
                propbuffer13: JSON.stringify({ playbackRate: 1.06, preload: true, autoplay: false, paused: true , onendedshow: "screenshot14", onendedunpause: "buffer14" }),
                propbuffer14: JSON.stringify({ playbackRate: 1.06, preload: true, autoplay: false, paused: true , onendedshow: "screenshot15", onendedunpause: "buffer15" }),
                propbuffer15: JSON.stringify({ playbackRate: 1.06, preload: true, autoplay: false, paused: true , onendedshow: "screenshot16", onendedunpause: "buffer16" }),
                propbuffer16: JSON.stringify({ playbackRate: 1.06, preload: true, autoplay: false, paused: true                                                           }),
                // style
                stylescreenshot01: JSON.stringify({ display: "none", objectFit: "none", objectPosition: `${( 0) * (100 / 16)}% 0%`, width: "calc(100% / 16)", height: "100%", top: "0%", left: `calc((100% / 16) * ${ 1 - 1})` }),
                stylescreenshot02: JSON.stringify({ display: "none", objectFit: "none", objectPosition: `${( 0) * (100 / 16)}% 0%`, width: "calc(100% / 16)", height: "100%", top: "0%", left: `calc((100% / 16) * ${ 2 - 1})` }),
                stylescreenshot03: JSON.stringify({ display: "none", objectFit: "none", objectPosition: `${( 0) * (100 / 16)}% 0%`, width: "calc(100% / 16)", height: "100%", top: "0%", left: `calc((100% / 16) * ${ 3 - 1})` }),
                stylescreenshot04: JSON.stringify({ display: "none", objectFit: "none", objectPosition: `${( 0) * (100 / 16)}% 0%`, width: "calc(100% / 16)", height: "100%", top: "0%", left: `calc((100% / 16) * ${ 4 - 1})` }),
                stylescreenshot05: JSON.stringify({ display: "none", objectFit: "none", objectPosition: `${( 4) * (100 / 16)}% 0%`, width: "calc(100% / 16)", height: "100%", top: "0%", left: `calc((100% / 16) * ${ 5 - 1})` }),
                stylescreenshot06: JSON.stringify({ display: "none", objectFit: "none", objectPosition: `${( 4) * (100 / 16)}% 0%`, width: "calc(100% / 16)", height: "100%", top: "0%", left: `calc((100% / 16) * ${ 6 - 1})` }),
                stylescreenshot07: JSON.stringify({ display: "none", objectFit: "none", objectPosition: `${( 4) * (100 / 16)}% 0%`, width: "calc(100% / 16)", height: "100%", top: "0%", left: `calc((100% / 16) * ${ 7 - 1})` }),
                stylescreenshot08: JSON.stringify({ display: "none", objectFit: "none", objectPosition: `${( 4) * (100 / 16)}% 0%`, width: "calc(100% / 16)", height: "100%", top: "0%", left: `calc((100% / 16) * ${ 8 - 1})` }),
                stylescreenshot09: JSON.stringify({ display: "none", objectFit: "none", objectPosition: `${( 8) * (100 / 16)}% 0%`, width: "calc(100% / 16)", height: "100%", top: "0%", left: `calc((100% / 16) * ${ 9 - 1})` }),
                stylescreenshot10: JSON.stringify({ display: "none", objectFit: "none", objectPosition: `${( 8) * (100 / 16)}% 0%`, width: "calc(100% / 16)", height: "100%", top: "0%", left: `calc((100% / 16) * ${10 - 1})` }),
                stylescreenshot11: JSON.stringify({ display: "none", objectFit: "none", objectPosition: `${( 8) * (100 / 16)}% 0%`, width: "calc(100% / 16)", height: "100%", top: "0%", left: `calc((100% / 16) * ${11 - 1})` }),
                stylescreenshot12: JSON.stringify({ display: "none", objectFit: "none", objectPosition: `${( 8) * (100 / 16)}% 0%`, width: "calc(100% / 16)", height: "100%", top: "0%", left: `calc((100% / 16) * ${12 - 1})` }),
                stylescreenshot13: JSON.stringify({ display: "none", objectFit: "none", objectPosition: `${(16) * (100 / 16)}% 0%`, width: "calc(100% / 16)", height: "100%", top: "0%", left: `calc((100% / 16) * ${13 - 1})` }),
                stylescreenshot14: JSON.stringify({ display: "none", objectFit: "none", objectPosition: `${(16) * (100 / 16)}% 0%`, width: "calc(100% / 16)", height: "100%", top: "0%", left: `calc((100% / 16) * ${14 - 1})` }),
                stylescreenshot15: JSON.stringify({ display: "none", objectFit: "none", objectPosition: `${(16) * (100 / 16)}% 0%`, width: "calc(100% / 16)", height: "100%", top: "0%", left: `calc((100% / 16) * ${15 - 1})` }),
                stylescreenshot16: JSON.stringify({ display: "none", objectFit: "none", objectPosition: `${(16) * (100 / 16)}% 0%`, width: "calc(100% / 16)", height: "100%", top: "0%", left: `calc((100% / 16) * ${16 - 1})` }),
            },
        }
    },
    "subwaysurfers": () => {
        const videos = [
            "subwaysurfer1",
            "subwaysurfer2",
            "subwaysurfer3",
            "subwaysurfer4",
        ];
        const video = videos[Math.round(Math.random() * (videos.length - 1))] + ".mp4";
        const style = { width: "20%", height: "100%", objectFit: "fill" };
        if (Math.random() > 0.5) {
            style.right = "0";
        }
        return {
            name: "subwaysurfers",
            short: "subway",
            description: "bro cant pay attention to the video or what",
            endpoint: "/api/scene",
            content: {
                // assets
                assetvideo: "video",
                // paths
                pathvideo: `subwaysurfer/${video}`,
                // props
                propvideo: JSON.stringify({
                    playbackRate: 1.2,
                    onendedend: true,
                    preservesPitch: true,
                    volume: 0.5
                }),
                // style
                stylevideo: JSON.stringify(style),
            },
        }
    },
    "tuff": () => {
        const tuffImages = [
            "skull1",
            "skull2",
            "skull3",
            "skull4",
            "troll1",
            "troll2",
            "troll3",
            "troll4",
            "troll5",
            "trollge1",
            "trollge2",
            "trollge3",
            "trollge4",
            "trollge5",
        ];
        const tuffSongs = [
            "tuff1",
            "tuff2",
            "tuff3",
            "tuff4",
        ];
        const tuffImage = tuffImages[Math.round(Math.random() * (tuffImages.length - 1))] + ".png";
        const tuffSong = tuffSongs[Math.round(Math.random() * (tuffSongs.length - 1))] + ".ogg";
        return {
            name: "tuff",
            short: "tuff",
            description: "ts so tuff",
            endpoint: "/api/scene",
            content: {
                // assets
                assetsound: "audio",
                assetscreenshot: "screenshot",
                assetvignette: "image",
                assettuff: "image",
                // paths
                pathsound: tuffSong,
                pathvignette: "vignette.png",
                pathtuff: `tuff/${tuffImage}`,
                // props
                propsound: JSON.stringify({
                    playbackRate: 0.8 + (Math.random() * 0.4),
                    onendedend: true,
                    preservesPitch: false
                }),
                // style
                stylescreenshot: JSON.stringify({ width: "100%", height: "100%", filter: "grayscale(1)" }),
                stylevignette: JSON.stringify({ width: "100%", height: "100%", opacity: 0.8 }),
                styletuff: JSON.stringify({ left: "40%", bottom: "10%", width: "20%", height: "15%", objectFit: "contain" }),
            },
        }
    },
    "tung": () => {
        const style = { width: "23%", height: "100%", objectFit: "fill" };
        const right = Math.random() > 0.5;
        if (!right) {
            style.left = (Math.random() * 50) + "%";
        } else {
            style.right = (Math.random() * 50) + "%";
        }
        return {
            name: "tung",
            short: "tung",
            description: "Tung Tung Tung Sahur",
            endpoint: "/api/scene",
            content: {
                // assets
                assetvideo: "video",
                // paths
                pathvideo: `tung.webm`,
                // props
                propvideo: JSON.stringify({
                    playbackRate: 1.3,
                    onendedend: true,
                    preservesPitch: true,
                    volume: 1
                }),
                // style
                stylevideo: JSON.stringify(style),
            },
        }
    },
    "yourlong": () => ({
        name: "yourlong",
        short: "yourlong",
        description: "YOUR LONG",
        endpoint: "/api/scene",
        content: {
            // assets
            assetscreenshot: "screenshot",
            assetvideo: "video",
            // paths
            pathvideo: `yourlong/yourlong.webm`,
            // props
            propvideo: JSON.stringify({
                playbackRate: 1,
                onendedend: true
            }),
            // style
            stylescreenshot: JSON.stringify({ left: "-50%", width: "200%", height: "100%" }),
            stylevideo: JSON.stringify({ width: "100%", height: "100%", objectFit: "fill" }),
        },
    }),
};

module.exports = presets;
