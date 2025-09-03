gdjs.LobbyCode = {};
gdjs.LobbyCode.localVariables = [];
gdjs.LobbyCode.GDBGObjects1= [];
gdjs.LobbyCode.GDBGObjects2= [];
gdjs.LobbyCode.GDSingleplayerObjects1= [];
gdjs.LobbyCode.GDSingleplayerObjects2= [];
gdjs.LobbyCode.GDMultiplayerObjects1= [];
gdjs.LobbyCode.GDMultiplayerObjects2= [];


gdjs.LobbyCode.eventsList0 = function(runtimeScene) {

{



}


{



}


{



}


{

gdjs.copyArray(runtimeScene.getObjects("Singleplayer"), gdjs.LobbyCode.GDSingleplayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.LobbyCode.GDSingleplayerObjects1.length;i<l;++i) {
    if ( gdjs.LobbyCode.GDSingleplayerObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.LobbyCode.GDSingleplayerObjects1[k] = gdjs.LobbyCode.GDSingleplayerObjects1[i];
        ++k;
    }
}
gdjs.LobbyCode.GDSingleplayerObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Untitled scene", true);
}}

}


};

gdjs.LobbyCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.LobbyCode.GDBGObjects1.length = 0;
gdjs.LobbyCode.GDBGObjects2.length = 0;
gdjs.LobbyCode.GDSingleplayerObjects1.length = 0;
gdjs.LobbyCode.GDSingleplayerObjects2.length = 0;
gdjs.LobbyCode.GDMultiplayerObjects1.length = 0;
gdjs.LobbyCode.GDMultiplayerObjects2.length = 0;

gdjs.LobbyCode.eventsList0(runtimeScene);
gdjs.LobbyCode.GDBGObjects1.length = 0;
gdjs.LobbyCode.GDBGObjects2.length = 0;
gdjs.LobbyCode.GDSingleplayerObjects1.length = 0;
gdjs.LobbyCode.GDSingleplayerObjects2.length = 0;
gdjs.LobbyCode.GDMultiplayerObjects1.length = 0;
gdjs.LobbyCode.GDMultiplayerObjects2.length = 0;


return;

}

gdjs['LobbyCode'] = gdjs.LobbyCode;
