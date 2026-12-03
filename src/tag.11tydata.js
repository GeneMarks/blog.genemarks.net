export default {
    eleventyComputed: {
        title: (data) => `${data.tag} - Archive`,
        rainbowMode: (data) => data.tag === "gaming",
        music: (data) => data.tag === "gaming" ? "chaolobby" : null,
    },
};
