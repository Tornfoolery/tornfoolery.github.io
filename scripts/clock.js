import { timezone } from "./config.js";
const tzDifference = timezone * 60 + new Date().getTimezoneOffset();
const offset = tzDifference * 60 * 1000;

function dateToText(date) {
  const hours = date.getHours();
  const minutes = date.getMinutes();
  const seconds = date.getSeconds();
  if (minutes < 10) minutes = "0" + minutes;
  if (hours < 10) hours = "0" + hours;
  return hours + ":" + minutes + ":" + seconds;
}

function updateClock() {
  const clockElement = document.querySelector("#clock");
  const date = new Date(new Date().getTime() + offset);
  const timeString = date.toLocaleString("en-US", {
    hour: "numeric",
    minute: "numeric",
    second: 'numeric',
    hour12: true,
  });

  clockElement.innerHTML = `${timeString}`;
}

function startClock() {
  updateClock();
  setInterval(updateClock, 1000);
}

startClock();
