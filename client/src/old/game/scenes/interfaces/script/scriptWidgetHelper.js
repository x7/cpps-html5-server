import { say } from '../interfaceHelper.js';

const LINES_PER_PAGE = 4;

const FAIRY_FABLES_SCRIPT = [
    { note: "Fairy Fables" },
    { name: "Twee:", message: "Once upon a time a prince was dressed all in red..." },
    { name: "Prince Redhood:", message: "Red?! Are you sure? It's not really my color." },
    { name: "Twee:", message: "Don't interrupt! I said he was dressed in RED!" },
    { name: "Prince Redhood:", message: "Oh. All right, then. What a lovely day!" },
    { name: "Twee:", message: "He was taking croissants to a hungry princess." },
    { name: "Prince Redhood:", message: "Golly, I hope she like pastries." },
    { name: "Twee:", message: "But suddenly, something jumped out of the trees!" },
    { name: "Prince Redhood:", message: "Oh no! A scary looking sheep!" },
    { name: "Big Bad Wool:", message: "BAA! I am the Big Bad Wool an I'm hungry!" },
    { name: "Prince Redhood:", message: "What great big teeth you've got!" },
    { name: "BigBad Wool:", message: "All the better to eat croissants with!" },
    { name: "Prince Redhood:", message: "No chance, woolly! They're for the princess." },
    { name: "Big Bad Wool:", message: "Well, then I'll huff and I'll puff..." },
    { name: "Twee:", message: "And the Big Bad Wool blew all the trees down." },
    { name: "Prince Redhood:", message: "Oh no! What am I going to do?" },
    { name: "Twee:", message: "You need to distract the sheep, of course!" },
    { name: "Prince Redhood:", message: "Oh yes. Look over there!" },
    { name: "Big Bad Wool:", message: "A unicorn flying through the sky? BAA-zaa!" },
    { name: "Prince Redhood:", message: "Aha, now I can escape!" },
    { name: "Twee::", message: "Finally the prince arrived at the castle." },
    { name: "Prince Redhood:", message: "Now I will climb up Grumpunzel's long hair." },
    { name: "Twee:", message: "You'll have to make do with a ladder." },
    { name: "Prince Redhood:", message: "If I must..." },
    { name: "Grumpunzel:", message: "La la la la..." },
    { name: "Prince Redhood:", message: "She's totally lost in la la land. What do I do now?" },
    { name: "Twee:", message: "Throw a magic snowball at her, of course!" },
    { note: "(Prince Redhood throws a snowball at Grumpunzel)" },
    { name: "Grumpunzel:", message: "Oi! What do you think you're doing?" },
    { name: "Prince Redhood::", message: "Princess! I've brought you some croissants!" },
    { name: "Grumpunzel:", message: "Croissants? I asked for COOKIES!" },
    { name: "Prince Redhood:", message: "Guess they don't call her Grumpunzel for nothing." },
    { name: "Twee:", message: "I think she should go back to la la land. ZAP!" },
    { name: "Big Bad Wool:", message: "BAA! Excuse me! I'm really hungry here!" },
    { name: "Twee:", message: "Well there are plenty of croissants to go 'round." },
    { name: "Prince Redhood:", message: "You'd better not wool them all down at once." },
    { name: "Twee:", message: "And they lived happily ever after." },
    { note: "THE END." }
];

export function showScriptPage(scene, page) {
    const last = Math.ceil(FAIRY_FABLES_SCRIPT.length / LINES_PER_PAGE) - 1;
    scene.scriptPage = page;
    scene.backButton.visible = page > 0;
    scene.nextButton.visible = page < last;
    scene.pageText.text = `Page ${page + 1} / ${last + 1}`;

    for(let index = 0; index < LINES_PER_PAGE; index++) {
        showScriptLine(scene.scriptLines[index], FAIRY_FABLES_SCRIPT[page * LINES_PER_PAGE + index]);
    }
}

function showScriptLine(row, line) {
    const isNote = line?.note != null;
    const isMessage = line?.message != null;
    row.note.visible = isNote;
    row.button.visible = isMessage;
    row.name.visible = isMessage;
    row.message.visible = isMessage;

    row.note.text = isNote ? line.note : "";
    row.name.text = isMessage ? line.name : "";
    row.message.text = isMessage ? line.message : "";
}

export function sayScriptLine(scene, index) {
    const line = FAIRY_FABLES_SCRIPT[scene.scriptPage * LINES_PER_PAGE + index];
    if(line?.message == null) {
        return;
    }

    say(line.message);
}
