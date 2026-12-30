import { drawPostcard } from "./postcardHelper.js";

const SYSTEM_SENDER = "sys";

const MAIL_TEXT = {
    trash: "Are you sure you want to recycle this postcard from %nickname%?",
    ignore: "This will permanently remove all postcards from %nickname%. Do you want to do this?"
};

function getSender(mail) {
    if(mail.sender === SYSTEM_SENDER) {
        return "Club Penguin";
    }

    return mail.sender;
}

function setHasMail(scene, hasMail) {
    for(const part of scene.mailParts) {
        part.visible = hasMail;
    }

    scene.noMail.visible = !hasMail;
}

function setReplyShown(scene, shown) {
    if(scene.replyShown === shown) {
        return;
    }

    scene.replyShown = shown;
    scene.reply.visible = true;
    scene.reply.input.enabled = shown;
    scene.reply.play(shown ? "mail_replyIn_play" : "mail_replyOut_play");
}

export function showMail(scene, mail) {
    scene.mail = mail;
    scene.mailPos = 0;
    drawMail(scene);
}

export function addMail(scene, item) {
    showMail(scene, [item, ...scene.mail]);
}

export function getOpenMail(scene) {
    return scene.mail[scene.mailPos];
}

export function countUnread(mail) {
    return mail.filter((item) => !item.read).length;
}

function drawMail(scene) {
    const mail = getOpenMail(scene);
    setHasMail(scene, mail != null);
    scene.cardError.visible = false;
    scene.cardLoading.visible = false;

    if(mail == null) {
        scene.card.removeAll(true);
        setReplyShown(scene, false);
        scene.updateUnread(0);

        return;
    }

    scene.count.setText(`MESSAGE\n${scene.mailPos + 1} of  ${scene.mail.length}`);
    drawPostcard(scene, scene.card, mail.postcard_id, getSender(mail), {
        details: mail.details,
        recipient: scene.username,
        loading: scene.cardLoading,
        joinRoom: scene.joinRoom,
        error: () => {
            scene.cardError.visible = true;
        }
    });
    setReplyShown(scene, scene.isBuddy(mail.sender_username));

    if(!mail.read) {
        mail.read = true;
        scene.packets.read(mail.id);
    }

    scene.updateUnread(countUnread(scene.mail));
}

export function pageMail(scene, step) {
    const position = scene.mailPos + step;
    if(position < 0 || position >= scene.mail.length) {
        return;
    }

    scene.mailPos = position;
    drawMail(scene);
}

function askAbout(scene, type, onYes) {
    const mail = getOpenMail(scene);
    if(mail == null) {
        return;
    }

    scene.promptText.setText(MAIL_TEXT[type].replace("%nickname%", getSender(mail)));
    scene.promptAction = () => onYes(mail);
    scene.prompt.visible = true;
}

export function askTrash(scene) {
    askAbout(scene, "trash", (mail) => {
        scene.trash.play("mail_trash_play");
        scene.packets.trash(mail.id);
        showMail(scene, scene.mail.filter((item) => item.id !== mail.id));
    });
}

export function askIgnore(scene) {
    askAbout(scene, "ignore", (mail) => {
        scene.packets.ignore(mail.sender_id);
        showMail(scene, scene.mail.filter((item) => item.sender_id !== mail.sender_id));
    });
}

export function closePrompt(scene) {
    scene.prompt.visible = false;
}

export function acceptPrompt(scene) {
    closePrompt(scene);
    scene.promptAction();
}

export function addMailHover(button, frame, animKey) {
    button.on("pointerover", () => {
        button.play(animKey);
    });

    button.on("pointerout", () => {
        button.stop();
        button.setFrame(frame);
    });
}

export function bounceIcons(scene, icons) {
    for(const icon of icons) {
        icon.restY ??= icon.y;
        scene.tweens.add({
            targets: icon,
            y: { from: icon.restY - 100, to: icon.restY },
            ease: "Bounce.Out",
            duration: 208
        });
    }
}
