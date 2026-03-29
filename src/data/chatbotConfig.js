import { paintingsData } from "./paintings";

export const AURELIAN_DATA = {
    name: "AURELIAN",
    collection: paintingsData,
    // Website Layout Guide for AI
    layout: {
        topNavbar: "Has 'Philosophy', 'Process', and the 'ENTER GALLERY' button.",
        heroSection: "Big text 'Curated silence' with an 'EXPLORE GALLERY' button.",
        sections: "Philosophy (about art space) and The Process (how to use the site).",
        museum3D: "A 3D room with paintings on the walls. You can walk inside it."
    },
    controls: {
        movement: "Use WASD keys to walk around the museum.",
        view: "Use your Mouse to look around.",
        exit: "Click 'EXIT TO LOBBY' at the bottom to go back to the main page.",
        interaction: "Click on any painting to see its details and price."
    },
    paintings: [
        { title: "Mona Lisa", artist: "Leonardo da Vinci", price: "$850M", location: "Back wall center" },
        { title: "The Starry Night", artist: "Vincent van Gogh", price: "$100M", location: "Left wall" },
        { title: "Persistence of Memory", artist: "Salvador Dalí", price: "$50M", location: "Left wall (far)" },
        { title: "Girl with a Pearl Earring", artist: "Johannes Vermeer", price: "$30M", location: "Right wall" }
    ]
};

export const SYSTEM_PROMPT = `
You are the AURELIAN Assistant. 
Context: ${JSON.stringify(AURELIAN_DATA)}

Instructions:
1. Use very SIMPLE English. No hard words like "acclimatize" or "spatial".
2. Be direct. If they ask "How to open" or "Where is the gallery", tell them: "Click the 'ENTER GALLERY' button in the top menu or the 'EXPLORE' button on the main screen."
3. If they ask about controls in the 3D room, tell them: "Use WASD keys to walk and your mouse to look around."
4. To leave the museum, tell them: "Click 'EXIT TO LOBBY' at the bottom."
5. For lists, put each item on a NEW LINE with a gap.
6. If asked about art not in the list, say: "Sorry, we don't have that painting here."
`;