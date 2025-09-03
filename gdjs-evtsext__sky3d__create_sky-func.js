
if (typeof gdjs.evtsExt__Sky3D__Create_Sky !== "undefined") {
  gdjs.evtsExt__Sky3D__Create_Sky.registeredGdjsCallbacks.forEach(callback =>
    gdjs._unregisterCallback(callback)
  );
}

gdjs.evtsExt__Sky3D__Create_Sky = {};


gdjs.evtsExt__Sky3D__Create_Sky.userFunc0xb97d78 = function GDJSInlineCode(runtimeScene, eventsFunctionContext) {
"use strict";
const layer = eventsFunctionContext.getArgument('layer');

if (!gdjs.__Sky3DExtension.skyInfo.has(layer)){
	const renderer = runtimeScene.getGame().getRenderer().getThreeRenderer();
	const scene = runtimeScene.getLayer(layer).getRenderer().getThreeScene();

	renderer.toneMapping = THREE.ACESFilmicToneMapping;
	var sky = new gdjs.__Sky3DExtension.Sky();
	sky.scale.setScalar( 450000 );
	scene.add( sky );

	var sun = new THREE.Vector3();

	const effectController = {
		turbidity: eventsFunctionContext.getArgument('turbidity'),
		rayleigh: eventsFunctionContext.getArgument('rayleigh'),
		mieCoefficient: eventsFunctionContext.getArgument('mieCoefficient') / 1000,
		mieDirectionalG: eventsFunctionContext.getArgument('mieDirectionalG'),
		elevation: eventsFunctionContext.getArgument('elevation'),
		azimuth: eventsFunctionContext.getArgument('azimuth'),
		exposure: eventsFunctionContext.getArgument('exposure')
	};

	const uniforms = sky.material.uniforms;
	uniforms[ 'turbidity' ].value = effectController.turbidity;
	uniforms[ 'rayleigh' ].value = effectController.rayleigh;
	uniforms[ 'mieCoefficient' ].value = effectController.mieCoefficient;
	uniforms[ 'mieDirectionalG' ].value = effectController.mieDirectionalG;

	const phi = THREE.MathUtils.degToRad( 90 - effectController.elevation );
	const theta = THREE.MathUtils.degToRad( effectController.azimuth );

	const x = Math.cos(theta) * Math.sin(phi);
	const y = Math.sin(theta) * Math.sin(phi);
	const z = Math.cos(phi);

	sun.set(x, y, z);

	uniforms[ 'sunPosition' ].value.copy( sun );
	renderer.toneMappingExposure  = effectController.exposure;

	gdjs.__Sky3DExtension.skyInfo.set(layer, { sky });
}

};
gdjs.evtsExt__Sky3D__Create_Sky.eventsList0 = function(runtimeScene, eventsFunctionContext) {

{


gdjs.evtsExt__Sky3D__Create_Sky.userFunc0xb97d78(runtimeScene, eventsFunctionContext);

}


};

gdjs.evtsExt__Sky3D__Create_Sky.func = function(runtimeScene, turbidity, rayleigh, mieCoefficient, mieDirectionalG, elevation, azimuth, exposure, layer, parentEventsFunctionContext) {
var eventsFunctionContext = {
  _objectsMap: {
},
  _objectArraysMap: {
},
  _behaviorNamesMap: {
},
  globalVariablesForExtension: runtimeScene.getGame().getVariablesForExtension("Sky3D"),
  sceneVariablesForExtension: runtimeScene.getScene().getVariablesForExtension("Sky3D"),
  localVariables: [],
  getObjects: function(objectName) {
    return eventsFunctionContext._objectArraysMap[objectName] || [];
  },
  getObjectsLists: function(objectName) {
    return eventsFunctionContext._objectsMap[objectName] || null;
  },
  getBehaviorName: function(behaviorName) {
    return eventsFunctionContext._behaviorNamesMap[behaviorName] || behaviorName;
  },
  createObject: function(objectName) {
    const objectsList = eventsFunctionContext._objectsMap[objectName];
    if (objectsList) {
      const object = parentEventsFunctionContext ?
        parentEventsFunctionContext.createObject(objectsList.firstKey()) :
        runtimeScene.createObject(objectsList.firstKey());
      if (object) {
        objectsList.get(objectsList.firstKey()).push(object);
        eventsFunctionContext._objectArraysMap[objectName].push(object);
      }
      return object;    }
    return null;
  },
  getInstancesCountOnScene: function(objectName) {
    const objectsList = eventsFunctionContext._objectsMap[objectName];
    let count = 0;
    if (objectsList) {
      for(const objectName in objectsList.items)
        count += parentEventsFunctionContext ?
parentEventsFunctionContext.getInstancesCountOnScene(objectName) :
        runtimeScene.getInstancesCountOnScene(objectName);
    }
    return count;
  },
  getLayer: function(layerName) {
    return runtimeScene.getLayer(layerName);
  },
  getArgument: function(argName) {
if (argName === "turbidity") return turbidity;
if (argName === "rayleigh") return rayleigh;
if (argName === "mieCoefficient") return mieCoefficient;
if (argName === "mieDirectionalG") return mieDirectionalG;
if (argName === "elevation") return elevation;
if (argName === "azimuth") return azimuth;
if (argName === "exposure") return exposure;
if (argName === "layer") return layer;
    return "";
  },
  getOnceTriggers: function() { return runtimeScene.getOnceTriggers(); }
};


gdjs.evtsExt__Sky3D__Create_Sky.eventsList0(runtimeScene, eventsFunctionContext);


return;
}

gdjs.evtsExt__Sky3D__Create_Sky.registeredGdjsCallbacks = [];