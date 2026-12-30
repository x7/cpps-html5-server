import { useState } from "react";
import { getWorld, send } from "../api.js";
import { formatDate, formatDay } from "../format.js";
import { useFeed } from "../hooks/useFeed.js";
import { notify } from "../notify.js";
import { scrollPage } from "../route.js";
import { shrinkPicture } from "../../shared/network/shrinkPicture.js";
import { AskDialog } from "../components/Dialog.jsx";
import { Page } from "../components/Frames.jsx";
import Icon from "../components/Icon.jsx";
import { Empty, Pending } from "../components/States.jsx";

const NEW_POST = { title: "", message: "" };

function getPicture(post) {
    if(!post.has_picture) {
        return null;
    }

    return `/api/blog/${post.id}/picture?world=${getWorld()}&v=${Date.parse(post.edited_at ?? post.created_at)}`;
}

export default function Blog() {
    const [editing, setEditing] = useState(null);
    const [deleting, setDeleting] = useState(null);
    const feed = useFeed("/blog", {}, 30);

    const edit = (post) => {
        setEditing(post);
        scrollPage(0);
    };

    const remove = async () => {
        if(await send(`/blog/${deleting.id}/delete`, {}, "Post deleted")) {
            setDeleting(null);
        }
    };

    if(editing != null) {
        return <PostForm post={editing} onClose={() => edit(null)} />;
    }

    if(feed.entries == null) {
        return <Pending failed={feed.failed} />;
    }

    return (
        <Page
            title="Blog"
            note={<>Shown on the <a className="player-link" href={`/whats-new/?world=${getWorld()}`} target="_blank">What's New page</a></>}
            tools={<button className="button primary" onClick={() => edit(NEW_POST)}><Icon name="pencil-simple" />Write a post</button>}
        >
            {feed.entries.length === 0 && <Empty title="No posts yet">Players see "No news yet" until you write one.</Empty>}
            {feed.entries.map((post) => <Post key={post.id} post={post} onEdit={() => edit(post)} onDelete={() => setDeleting(post)} />)}
            {feed.hasMore && <button className="more" onClick={feed.loadMore}>Load older posts</button>}
            {deleting != null && (
                <AskDialog title="Delete this post?" label="Delete post" tone="danger" onClose={() => setDeleting(null)} onSave={remove}>
                    "{deleting.title}" is removed from the What's New page. You can't undo this.
                </AskDialog>
            )}
        </Page>
    );
}

function Post({ post, onEdit, onDelete }) {
    const picture = getPicture(post);

    return (
        <article className="post">
            <div>
                <h2>{post.title}</h2>
                <p className="lead"><time title={formatDate(post.created_at)}>{formatDay(post.created_at)}</time> by {post.author}{post.edited_at != null && ", edited"}</p>
                <p>{post.message}</p>
                <div className="toolbar">
                    <button className="button" onClick={onEdit}><Icon name="pencil-simple" />Edit</button>
                    <button className="button danger" onClick={onDelete}>Delete</button>
                </div>
            </div>
            {picture != null && <img src={picture} alt="" />}
        </article>
    );
}

function PostForm({ post, onClose }) {
    const [title, setTitle] = useState(post.title);
    const [message, setMessage] = useState(post.message);
    const [picture, setPicture] = useState(() => getPicture(post));
    const [sending, setSending] = useState(false);
    const isNew = post.id == null;

    const pickPicture = async (event) => {
        const file = event.target.files[0];
        event.target.value = "";
        if(file == null) {
            return;
        }

        const bitmap = await createImageBitmap(file).catch(() => null);
        if(bitmap == null) {
            notify("That picture doesn't work, try another one", "bad");
            return;
        }

        setPicture(shrinkPicture(bitmap));
    };

    const save = async (event) => {
        event.preventDefault();
        setSending(true);
        const body = { title: title, message: message, keep_picture: picture != null };
        if(picture?.startsWith("data:")) {
            body.picture = picture.split(",")[1];
        }

        if(await send(isNew ? "/blog" : `/blog/${post.id}`, body, isNew ? "Post is live" : "Post saved")) {
            onClose();
            return;
        }

        setSending(false);
    };

    return (
        <Page title={isNew ? "Write a post" : "Edit post"} note="Everyone can read it as soon as you save.">
            <form className="post-form" onSubmit={save}>
                <label className="field">Title<input value={title} onChange={(event) => setTitle(event.target.value)} maxLength={80} autoFocus required /></label>
                <label className="field">Text<textarea value={message} onChange={(event) => setMessage(event.target.value)} rows={10} maxLength={5000} required /></label>
                {picture != null && <img src={picture} alt="" />}
                <div className="toolbar">
                    <label className="button">{picture == null ? "Add a picture" : "Change picture"}<input type="file" accept="image/png, image/jpeg, image/gif, image/webp" onChange={pickPicture} /></label>
                    {picture != null && <button type="button" className="button" onClick={() => setPicture(null)}>Remove picture</button>}
                </div>
                <footer>
                    <button type="button" className="button" onClick={onClose}>Cancel</button>
                    <button className="button primary" disabled={sending}>{isNew ? "Post" : "Save"}</button>
                </footer>
            </form>
        </Page>
    );
}
