
import "./styles.css";
import { weatherdata } from "./weather.js";
import odinImage from "./images/odin.png";

const image = document.createElement("img");
image.src = odinImage;

document.body.appendChild(image);

const res = await weatherdata();
console.log(res);
