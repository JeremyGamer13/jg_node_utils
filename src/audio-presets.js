const presets = {
    // set
    "ding": () => ({
        name: "ding",
        short: "ding",
        description: "yes you did it good job",
        endpoint: "/api/audio",
        content: {
            speed: 1,
            volume: 0.2,
            path: "ding.mp3",
        },
    }),
    "buzzer": () => ({
        name: "buzzer",
        short: "buzzer",
        description: "no incorrect",
        endpoint: "/api/audio",
        content: {
            speed: 1,
            volume: 0.1,
            path: "buzzer.mp3",
        },
    }),

    "applause": () => ({
        name: "applause",
        short: "applause",
        description: "yay you did it",
        endpoint: "/api/audio",
        content: {
            speed: 1,
            volume: 0.3,
            path: "applause.ogg",
        },
    }),
    "awww": () => ({
        name: "awww",
        short: "awww",
        description: "awww",
        endpoint: "/api/audio",
        content: {
            speed: 1,
            volume: 0.3,
            path: "awww.mp3",
        },
    }),
    "boo": () => ({
        name: "boo",
        short: "boo",
        description: "boo get off the stage",
        endpoint: "/api/audio",
        content: {
            speed: 1.4,
            volume: 0.3,
            path: "boo.mp3",
        },
    }),
    "boring": () => ({
        name: "boring",
        short: "boring",
        description: "BOOORIIINNG",
        endpoint: "/api/audio",
        content: {
            speed: 1,
            volume: 0.1,
            path: "boring.mp3",
        },
    }),
    "foghorn": () => ({
        name: "foghorn",
        short: "foghorn",
        description: "eeeeew",
        endpoint: "/api/audio",
        content: {
            speed: 1,
            volume: 0.1,
            path: "foghorn.mp3",
        },
    }),
    "gasp": () => ({
        name: "gasp",
        short: "gasp",
        description: "oh my god Really",
        endpoint: "/api/audio",
        content: {
            speed: 1,
            volume: 0.6,
            path: "gasp.mp3",
        },
    }),

    "animatronicreveal": () => ({
        name: "animatronicreveal",
        short: "reveal",
        description: "usually the first night isn't that bad in any of the games so i'll play through",
        endpoint: "/api/audio",
        content: {
            speed: 1,
            volume: 0.2,
            path: "animatronicreveal.ogg",
        },
    }),
    "burp": () => ({
        name: "burp",
        short: "burp",
        description: "buuurahhhhh",
        endpoint: "/api/audio",
        content: {
            speed: 6,
            path: "burp.mp3",
        },
    }),
    "erm": () => ({
        name: "erm",
        short: "erm",
        description: "erm what the sigma",
        endpoint: "/api/audio",
        content: {
            speed: 2,
            path: "ErmWhatTheSigma.mp3",
        },
    }),
    "huh": () => ({
        name: "huh",
        short: "huh",
        description: "huh",
        endpoint: "/api/audio",
        content: {
            speed: 1,
            volume: 0.15,
            path: "huh.mp3",
        },
    }),
    "smokealarm": () => ({
        name: "smokealarm",
        short: "smoke",
        description: "man i forgot to change that battery again",
        endpoint: "/api/audio",
        content: {
            speed: 1,
            volume: 0.1,
            path: "smoke_alarm.mp3",
        },
    }),

    // variable
    "hopon": (username = "user") => ({
        name: "hopon",
        short: "hopon",
        description: "tell jeremy too hop on",
        endpoint: "/api/tts",
        content: {
            play: true,
            playspeed: 1.76,
            text: `${username} said hop on right now!`,
        },
    }),
};

module.exports = presets;
