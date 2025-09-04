import React from "react";
import { ViroARSceneNavigator } from "@viro-community/react-viro";
import ARScene from "./src/components/ARScene.js";

const App = () => {
  return (
    <ViroARSceneNavigator
      autofocus={true}
      initialScene={{ scene: ARScene }}
    />
  );
};

export default App;
