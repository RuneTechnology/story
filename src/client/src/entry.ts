import { Runtime } from "foldkit";
import { init, Model, update, view } from "./main";
import "./style.css";

const root = document.getElementById("root");

if (!root) {
  throw new Error("Missing #root element");
}

const application = Runtime.makeApplication({
  Model,
  init,
  update,
  view,
  container: root,
});

Runtime.run(application);
