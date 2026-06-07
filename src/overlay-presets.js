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
};

module.exports = presets;
