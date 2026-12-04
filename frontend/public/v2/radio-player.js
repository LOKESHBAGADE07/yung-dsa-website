const playerOrigin = "https://www.youtube-nocookie.com";

function buttonFrom(link) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = link.className;
  button.append(...link.childNodes);
  link.replaceWith(button);
  return button;
}

export function enableRecordPlayer(station) {
  if (!station) return;
  const {track, videoId, preview, duration} = station.dataset;
  const status = station.querySelector(".radio-status");
  const videoPanel = station.querySelector(".radio-video");
  const videoSlot = station.querySelector(".radio-player");
  const watchLink = videoPanel.querySelector("a");
  const fullUrl = watchLink.href;
  const hookUrl = station.querySelector("[data-radio-toggle]").href;
  const cue = Number(station.dataset.start) || 0;
  const end = cue + Number(duration);
  const full = buttonFrom(station.querySelector("[data-full-video]"));
  const deck = buttonFrom(station.querySelector("[data-radio-toggle]"));
  const label = deck.querySelector("[data-radio-label]");
  const audio = document.createElement("audio");
  audio.preload = "none";
  station.append(audio);
  const hasPreview = Boolean(preview && audio.canPlayType("audio/mp4"));
  full.setAttribute("aria-controls", videoPanel.id);
  full.setAttribute("aria-expanded", "false");
  let frame;
  let handshake;
  let timeout;
  let previewFinished = false;

  function showPreviewControl(playing) {
    const action = playing ? "Pause preview" : "Play " + duration + "s preview";
    label.textContent = hasPreview ? action : "Play record";
    deck.setAttribute("aria-label", (hasPreview ? action : "Play") + " · " + track);
    deck.dataset.sound = playing ? "on" : "off";
  }
  function closeVideo() {
    clearInterval(handshake);
    clearTimeout(timeout);
    window.removeEventListener("message", receive);
    frame?.remove();
    frame = undefined;
    videoPanel.hidden = true;
    full.setAttribute("aria-expanded", "false");
    full.textContent = "Play full video";
    station.dataset.playing = "false";
    status.textContent = "";
  }
  function send(message) {
    frame?.contentWindow?.postMessage(JSON.stringify({...message, id: "pune06-player", channel: "widget"}), playerOrigin);
  }
  function receive(event) {
    if (event.source !== frame?.contentWindow || event.origin !== playerOrigin) return;
    let data;
    try { data = typeof event.data === "string" ? JSON.parse(event.data) : event.data; } catch { return; }
    if (!data) return;
    if (data.event === "onReady" || data.event === "initialDelivery") {
      clearInterval(handshake);
      for (const name of ["onStateChange", "onError"]) send({event: "command", func: "addEventListener", args: [name]});
    }
    if (data.event === "onError") {
      clearInterval(handshake);
      clearTimeout(timeout);
      station.dataset.playing = "false";
      status.textContent = "This player couldn’t open the track. Use Watch on YouTube.";
      return;
    }
    const state = data.event === "onStateChange" ? data.info : data.info?.playerState;
    if (typeof state !== "number") return;
    clearTimeout(timeout);
    station.dataset.playing = String(state === 1);
    const messages = {1: "Now playing · " + track, 2: "Paused", 0: "Record finished", 3: "Buffering…"};
    const message = messages[state] || "Press play in the video to listen.";
    if (status.textContent !== message) status.textContent = message;
  }
  function toggleVideo(start = 0) {
    if (frame) { closeVideo(); return; }
    audio.pause();
    showPreviewControl(false);
    station.dataset.playing = "false";
    frame = document.createElement("iframe");
    frame.title = track + " by Yung DSA · Official YouTube player";
    frame.id = "pune06-player";
    frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    frame.allowFullscreen = true;
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    const src = new URL("/embed/" + videoId, playerOrigin);
    src.search = new URLSearchParams({autoplay: "1", playsinline: "1", rel: "0", enablejsapi: "1", origin: location.origin});
    if (start) src.searchParams.set("start", String(start));
    watchLink.href = start ? hookUrl : fullUrl;
    frame.src = src.href;
    const listen = () => send({event: "listening"});
    frame.addEventListener("load", event => {
      if (event.currentTarget !== frame) return;
      listen();
      let attempts = 0;
      handshake = setInterval(() => {
        listen();
        if (++attempts >= 50) clearInterval(handshake);
      }, 400);
    }, {once: true});
    window.addEventListener("message", receive);
    full.setAttribute("aria-expanded", "true");
    full.textContent = "Close video";
    videoPanel.hidden = false;
    status.textContent = "Opening the official player…";
    videoSlot.append(frame);
    videoPanel.scrollIntoView({block: "nearest", behavior: "instant"});
    timeout = setTimeout(() => {
      status.textContent = "Press play in the video, or use Watch on YouTube.";
    }, 10000);
  }
  function playPreview() {
    if (frame) closeVideo();
    if (!audio.paused) { audio.pause(); return; }
    if (!audio.src || audio.error) {
      audio.src = preview + "#t=" + cue + "," + end;
      audio.currentTime = cue;
    } else if (previewFinished || audio.ended || audio.currentTime < cue || audio.currentTime >= end) {
      audio.currentTime = cue;
    }
    previewFinished = false;
    status.textContent = "Loading preview…";
    audio.play().catch(error => {
      if (frame || error.name === "AbortError") return;
      showPreviewControl(false);
      showAudioFallback();
    });
  }
  function showAudioFallback() {
    const link = document.createElement("a");
    link.href = hookUrl;
    link.textContent = "Open the track on YouTube.";
    status.replaceChildren("The audio preview couldn’t play. ", link);
  }
  function finishPreview() {
    if (frame || previewFinished) return;
    previewFinished = true;
    audio.pause();
    station.dataset.playing = "false";
    showPreviewControl(false);
    status.textContent = "Preview finished";
  }
  audio.addEventListener("timeupdate", () => {
    if (!audio.paused && audio.currentTime >= end) finishPreview();
  });
  audio.addEventListener("playing", () => {
    if (frame) return;
    station.dataset.playing = "true";
    showPreviewControl(true);
    status.textContent = "Now playing · " + track + " preview";
  });
  audio.addEventListener("pause", () => {
    if (frame || previewFinished || !audio.hasAttribute("src")) return;
    if (audio.ended || audio.currentTime >= end - 0.02) { finishPreview(); return; }
    station.dataset.playing = "false";
    showPreviewControl(false);
    status.textContent = "Preview paused";
  });
  audio.addEventListener("ended", finishPreview);
  audio.addEventListener("error", () => {
    if (frame || !audio.hasAttribute("src")) return;
    station.dataset.playing = "false";
    showPreviewControl(false);
    showAudioFallback();
  });
  function close() {
    audio.pause();
    if (audio.hasAttribute("src")) {
      audio.removeAttribute("src");
      audio.load();
    }
    closeVideo();
    showPreviewControl(false);
  }
  showPreviewControl(false);
  deck.addEventListener("click", hasPreview ? playPreview : () => toggleVideo(Number(station.dataset.videoStart)));
  full.addEventListener("click", () => toggleVideo());
  station.addEventListener("radio:close", close);
  window.addEventListener("pagehide", close);
}
