const audio = document.getElementById("PantyShot");
const word = document.getElementById("word");
const playBtn = document.getElementById("playBtn");
const volume = document.getElementById("volume");
const seek = document.getElementById("seek");
const timeLabel = document.getElementById("time");

audio.volume = volume.value / 100;

const lyrics = [
  {start: 0.7, end: 5.0, text: "♫" },   
  { start: 5.5, end: 6.0, text: "FIVE" },
  { start: 6.1, end: 6.5, text: "YEAR" },
  { start: 6.6, end: 7.0, text: "OLD" },
  { start: 7.1, end: 10.0, text: "panty shooooot" },
  { start: 10.3, end: 11.7, text: "I can see between her" },
  { start: 11.9, end: 13.5, text: "leeeegs.." },
  { start: 14.0, end: 14.9, text: "FIVE YEAR OLD" },
  { start: 15.1, end: 15.7, text: "PANTY SHOT" },
  { start: 15.9, end: 16.3, text: "tuh.." },
  { start: 17.7, end: 18.1, text: "YEEAH" },
  { start: 20.0, end: 20.7, text: "YEAAH" },
  { start: 22.3, end: 23.0, text: "YEEAH" },
  { start: 24.0, end: 24.7, text: "FIVE YEAR OLD" },
  { start: 24.9, end: 25.5, text: "muthafucking" },
  { start: 26.0, end: 26.9, text: "PANTY SHOT" },
  { start: 27.0, end: 28.5, text: "CANT COMPLAIN" },
  { start: 29.0, end: 30.5, text: "I DIDNT EVEN" },
  { start: 30.6, end: 31.3, text: "TOUCH YOU" },
  { start: 31.4, end: 31.6, text: "SO I CANT" },
  { start: 31.7, end: 33.0, text: "BE BLAMEEDD" },
  { start: 34.0, end: 34.6, text: "FIVE YEAR OLD" },
  { start: 35.0, end: 36.0, text: "PANTY SHOT" },
  { start: 36.3, end: 36.8, text: "HIT" },
  { start: 37.0, end: 38.0, text: "MY BRAIN" },
  { start: 38.2, end: 39.0, text: "MY LIFE" },
  { start: 39.1, end: 39.5, text: "HAS" },
  { start: 39.8, end: 40.3, text: "MEANING" },
  { start: 40.5, end: 41.5, text: "WHEN SHE SPREADS" },
  { start: 41.6, end: 42.5, text: "HER LEEGSSS" },
  { start: 43.0, end: 43.9, text: "FIVE YEAR OLD" },
  { start: 44.0, end: 46.0, text: "pantyy shooooot..." },
  { start: 46.9, end: 48.1, text: "i can see between her" },
  { start: 48.2, end: 50.3, text: "legggss..." },
  { start: 50.9, end: 51.6, text: "FIVE YEAR OLD" },
  { start: 51.9, end: 52.5, text: "PANTY SHOT" },
  { start: 52.9, end: 53.5, text: "tuh.." },
  { start: 55.0, end: 55.3, text: "hey" },
  { start: 55.5, end: 56.0, text: "HEY" },
  { start: 56.1, end: 57.0, text: "HEY HEY" },
  { start: 61.0, end: 61.6, text: "SHOT" },
  { start: 63.0, end: 63.9, text: "SHOT" },
  { start: 65.0, end: 65.9, text: "SHOT" },
  { start: 66.1, end: 66.9, text: "FIVE YEAR OLD" },
  { start: 67.0, end: 67.9, text: "muthafucking" },
  { start: 68.4, end: 69.5, text: "PANTY SHOT" },
  { start: 69.6, end: 70.3, text: "CANT" },
  { start: 70.4, end: 71.5, text: "COMPLAIN" },
  { start: 71.6, end: 73.0, text: "I DIDNT EVEN TOUCH YOU" },
  { start: 73.1, end: 73.9, text: "SO I CANT" },
  { start: 74.0, end: 75.6, text: "BE BLAMEDD" },
  { start: 76.2, end: 76.9, text: "FIVE YEAR OLD" },
  { start: 77.0, end: 78.0, text: "PANTY SHOT" },
  { start: 78.1, end: 78.9, text: "HIT" },
  { start: 79.0, end: 79.7, text: "MY BRAIN" },
  { start: 80.1, end: 81.0, text: "MY LIFE" },
  { start: 81.1, end: 81.8, text: "HAS" },
  { start: 81.9, end: 83.5, text: "MEANING WHEN SHE SPREADS" },
  { start: 83.6, end: 84.5, text: "HER LEGGSSS" },
  { start: 84.7, end: 85.3, text: "FIVE" },
  { start: 85.4, end: 85.9, text: "YEAR" },
  { start: 86.0, end: 86.7, text: "OLD" },
  { start: 86.8, end: 87.3, text: "PANTY" },
  { start: 87.4, end: 88.0, text: ".." },
  { start: 88.1, end: 88.9, text: "SHOT" },
  { start: 89.1, end: 90.0, text: "ME SUFFER AGAIN" },
  { start: 90.2, end: 92.4, text: "BECAUSE ME WANT TO FUCK AND WANT TO FUCK AND TOUCH THE CHILDREN" },
  { start: 92.5, end: 93.4, text: "YOU SEE ME RIGHT!?" },
  { start: 93.6, end: 94.4, text: "ME SUFFER AGAIN" },
  { start: 94.5, end: 96.9, text: "BECAUSE ME WANT TO FUCK AND WANT TO FUCK AND TOUCH THE CHILDREN" },
  { start: 97.0, end: 101.3, text: "ME FUCKED FOR LIFE, ME GROW OLD AND THEN, THEY DONT WANT ME BUT I STILL WANT THEM" },
  { start: 101.4, end: 103.5, text: "THEY WANT ME FUCKED BECAUSE I BE THE MONSTER" },
  { start: 103.7, end: 107.8, text: "and im getting down in my evil ways.." },
  { start: 108.0, end: 109.9, text: "im gettin down in my evil.." },
  { start: 110.0, end: 113.9, text: "wayss.." },
  { start: 114.8, end: 115.4, text: "RIGHT" },
  { start: 115.5, end: 116.9, text: "ME SUFFER AGAIN" },
  { start: 117.0, end: 119.0, text: "BECAUSE ME WANT TO FUCK AND WANT TO FUCK AND TOUCH THE CHILDREN" },
  { start: 119.1, end: 121.5, text: "THEY WANT ME DEAD BECAUSE I BE THE MONSTER" },
  { start: 121.6, end: 124.2, text: "THERE SEE I WANT THEIR BABY, they think im john wayne gracy" },
  { start: 124.3, end: 125.5, text: "SAY RIGHT, ME SUFFER AGAIN" },
  { start: 125.6, end: 128.1, text: "BECAUSE ME WANT TO FUCK AND WANT TO FUCK AND TOUCH THE CHILDREN" },
  { start: 128.2, end: 130.5, text: "ME FUCKED FOR LIFE, ME GROW OLD AND THEN" },
  { start: 130.6, end: 131.3, text: "I WANT TO" },
  { start: 131.4, end: 135.5, text: "5 year old . . ." },
  { start: 135.6, end: 138.5, text: "panty shooot..." },
  { start: 138.6, end: 140.0, text: "i can see between her" },
  { start: 140.1, end: 142.1, text: "leggss" },
  { start: 142.2, end: 145.3, text: "5 YEAR OLD" },
  { start: 145.4, end: 146.4, text: "5 year old" },
  { start: 146.5, end: 147.5, text: "PANTY SHOT" },
  { start: 147.7, end: 149.2, text: "CANT COMPLAIN" },
  { start: 149.3, end: 151.3, text: "I DIDNT EVEN TOUCH YOU" },
  { start: 151.4, end: 152.4, text: "SO I CANT" },
  { start: 152.5, end: 153.8, text: "BE BLAMEEDD" },
  { start: 154.1, end: 155.2, text: "5 YEAR OLD" },
  { start: 155.3, end: 156.5, text: "PANTY SHOT" },
  { start: 156.6, end: 157.4, text: "HIT" },
  { start: 157.5, end: 158.5, text: "MY BRAIN" },
  { start: 158.6, end: 159.5, text: "MY LIFE" },
  { start: 159.6, end: 160.2, text: "HAS" },
  { start: 160.3, end: 161.0, text: "MEANING" },
  { start: 161.1, end: 161.7, text: "WHEN SHE SPREADS" },
  { start: 161.8, end: 162.9, text: "HER LEEGSSS" },
  { start: 163.2, end: 164.5, text: "FIVE" },
  { start: 164.8, end: 165.8, text: "YEAR" },
  { start: 166.0, end: 167.3, text: "OLD" },
  { start: 167.4, end: 167.7, text: "PANTY" },
  { start: 167.9, end: 168.4, text: "SHOT" },
  { start: 168.9, end: 170.0, text: "SHOT" },
  { start: 170.1, end: 171.0, text: "SHOT" },
  { start: 171.2, end: 173.0, text: "~shooot >///<" },

];

function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

audio.addEventListener("loadedmetadata", () => {
  seek.max = audio.duration;
  timeLabel.textContent = `0:00 / ${formatTime(audio.duration)}`;
});

playBtn.addEventListener("click", () => {
  if (audio.paused) {
    audio.play();
    playBtn.textContent = "⏸";
  } else {
    audio.pause();
    playBtn.textContent = "▶";
  }
});

volume.addEventListener("input", () => {
  audio.volume = volume.value / 100;
});

seek.addEventListener("input", () => {
  audio.currentTime = seek.value;
});

audio.addEventListener("timeupdate", () => {
  const time = audio.currentTime;

  seek.value = time;
  timeLabel.textContent = `${formatTime(time)} / ${formatTime(audio.duration)}`;

  const current = lyrics.find(
    line => time >= line.start && time <= line.end
  );

  if (current) {
    word.textContent = current.text;
    word.classList.add("show");
  } else {
    word.classList.remove("show");
  }
});