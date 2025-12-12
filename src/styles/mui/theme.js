const { createTheme } = require("@mui/material")
const { Palette} = require("@mui/icons-material")
const backgroundColour = "#FFF3F3";
const primaryColour = "#6365AC"
const textColour = "#c1c146ff"
const secondaryColour = "#8B95C9"
const highlightColour = "#EC058E"



let theme = createTheme({
    palette: {
        mode: "light",
        background: {
            default: backgroundColour
        },
        primary: {
            main: primaryColour
        },
        secondary: {
            main: secondaryColour
        },
        tertiary: {
            main: highlightColour
        },
        icon: {
            main: textColour
        },
        error: {
            main: "#D80027"
        },
    },
});


// Dark Theme
const backgroundColourdark = "#FFF3F3";
const primaryColourdark = "#6365AC"
const textColourdark = "#242423"
const secondaryColourdark = "#8B95C9"
const highlightColourdark = "#EC058E"

// Theme
let darkTheme = createTheme({
    palette: {
        mode: "dark",
        background: {
            default: backgroundColourdark
        },
        primary: {
            main: primaryColourdark
        },
        secondary: {
            main: secondaryColourdark
        },
        tertiary: {
            main: highlightColourdark
        },
        icon: {
            main: textColourdark
        },
        error: {
            main: "#D80027"
        },
    },
});

export { theme , darkTheme};

