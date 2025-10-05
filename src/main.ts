import "./style.css";
import React from "react";

/* import { vanillaThreeJS } from "./Vanilla3JS";
vanillaThreeJS(); */

import { createRoot } from "react-dom/client";
import { SceneWithR3F } from "./R3F";

const root = createRoot(document.getElementById("app")!);
root.render(React.createElement(SceneWithR3F));
