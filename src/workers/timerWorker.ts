/* eslint-disable no-restricted-globals */
let timer: ReturnType<typeof setInterval> | null = null;

self.onmessage = (
  e: MessageEvent<{ action: "start" | "stop"; duration: number }>,
) => {
  if (e.data.action === "start") {
    if (timer) clearInterval(timer);

    let timeLeft = e.data.duration;

    timer = setInterval(() => {
      timeLeft--;
      self.postMessage(timeLeft);
      if (timeLeft <= 0) clearInterval(timer!);
    }, 1000);
  }

  if (e.data.action === "stop" && timer) {
    clearInterval(timer);
  }
};

export {};
