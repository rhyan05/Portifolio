import assert from "node:assert/strict";
import { youtubeId, youtubePreviewUrl } from "../src/lib/youtube.ts";
import { resolveProjectFilter, resolveTerminalCommand } from "../src/lib/terminal.ts";

assert.equal(youtubeId("https://youtu.be/BicotUEnj6E"), "BicotUEnj6E");
assert.equal(youtubeId("https://www.youtube.com/watch?v=KzQmiNRJf60"), "KzQmiNRJf60");
assert.equal(youtubeId("https://youtube.com/shorts/abcdefghijk?feature=share"), "abcdefghijk");
assert.equal(youtubeId("https://www.youtube.com/embed/abcdefghijk"), "abcdefghijk");
assert.equal(youtubeId("https://stone-challenge-eight.vercel.app/"), null);
assert.equal(youtubeId(undefined), null);

const preview = new URL(youtubePreviewUrl("KzQmiNRJf60", 10, 25));
assert.equal(preview.hostname, "www.youtube-nocookie.com");
assert.equal(preview.pathname, "/embed/KzQmiNRJf60");
assert.equal(preview.searchParams.get("autoplay"), "1");
assert.equal(preview.searchParams.get("mute"), "1");
assert.equal(preview.searchParams.get("controls"), "0");
assert.equal(preview.searchParams.get("start"), "10");
assert.equal(preview.searchParams.get("end"), "25");

assert.equal(resolveTerminalCommand("  Projetos "), "projects");
assert.equal(resolveTerminalCommand("CURRÍCULO"), "cv");
assert.equal(resolveTerminalCommand("resume"), "cv");
assert.equal(resolveTerminalCommand("contato"), "contact");
assert.equal(resolveTerminalCommand("skills"), "stack");
assert.equal(resolveTerminalCommand("limpar"), "clear");
assert.equal(resolveTerminalCommand("sair"), "exit");
assert.equal(resolveTerminalCommand("comando-desconhecido"), null);

assert.equal(resolveProjectFilter("projects"), "all");
assert.equal(resolveProjectFilter("projetos front-end"), "frontend");
assert.equal(resolveProjectFilter("projects Front End"), "frontend");
assert.equal(resolveProjectFilter("projects backend"), "backend");
assert.equal(resolveProjectFilter("projetos machine learning"), "machine-learning");
assert.equal(resolveProjectFilter("projects ml"), "machine-learning");
assert.equal(resolveProjectFilter("projetos ferramentas"), "tools");
assert.equal(resolveProjectFilter("projects banana"), null);

console.log("terminal/preview checks ok");
