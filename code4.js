gdjs.LoadOrSaveLevelCode = {};
gdjs.LoadOrSaveLevelCode.localVariables = [];
gdjs.LoadOrSaveLevelCode.GDNewLevelObjects1= [];
gdjs.LoadOrSaveLevelCode.GDNewLevelObjects2= [];
gdjs.LoadOrSaveLevelCode.GDLoadLevelObjects1= [];
gdjs.LoadOrSaveLevelCode.GDLoadLevelObjects2= [];
gdjs.LoadOrSaveLevelCode.GDlevelNameObjects1= [];
gdjs.LoadOrSaveLevelCode.GDlevelNameObjects2= [];


gdjs.LoadOrSaveLevelCode.mapOfGDgdjs_9546LoadOrSaveLevelCode_9546GDLoadLevelObjects1Objects = Hashtable.newFrom({"LoadLevel": gdjs.LoadOrSaveLevelCode.GDLoadLevelObjects1});
gdjs.LoadOrSaveLevelCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("levelName"), gdjs.LoadOrSaveLevelCode.GDlevelNameObjects1);
{runtimeScene.getGame().getVariables().get("Game").setString("Load");
}{runtimeScene.getGame().getVariables().getFromIndex(4).setString((( gdjs.LoadOrSaveLevelCode.GDlevelNameObjects1.length === 0 ) ? "" :gdjs.LoadOrSaveLevelCode.GDlevelNameObjects1[0].getBehavior("Text").getText()));
}{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Untitled scene", false);
}}

}


};gdjs.LoadOrSaveLevelCode.mapOfGDgdjs_9546LoadOrSaveLevelCode_9546GDNewLevelObjects1Objects = Hashtable.newFrom({"NewLevel": gdjs.LoadOrSaveLevelCode.GDNewLevelObjects1});
gdjs.LoadOrSaveLevelCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("levelName"), gdjs.LoadOrSaveLevelCode.GDlevelNameObjects1);
{runtimeScene.getGame().getVariables().get("Game").setString("New");
}{runtimeScene.getGame().getVariables().getFromIndex(4).setString((( gdjs.LoadOrSaveLevelCode.GDlevelNameObjects1.length === 0 ) ? "" :gdjs.LoadOrSaveLevelCode.GDlevelNameObjects1[0].getBehavior("Text").getText()));
}{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Untitled scene", false);
}}

}


};gdjs.LoadOrSaveLevelCode.eventsList2 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("LoadLevel"), gdjs.LoadOrSaveLevelCode.GDLoadLevelObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.LoadOrSaveLevelCode.mapOfGDgdjs_9546LoadOrSaveLevelCode_9546GDLoadLevelObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {

{ //Subevents
gdjs.LoadOrSaveLevelCode.eventsList0(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewLevel"), gdjs.LoadOrSaveLevelCode.GDNewLevelObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.LoadOrSaveLevelCode.mapOfGDgdjs_9546LoadOrSaveLevelCode_9546GDNewLevelObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {

{ //Subevents
gdjs.LoadOrSaveLevelCode.eventsList1(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.LoadOrSaveLevelCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.LoadOrSaveLevelCode.GDNewLevelObjects1.length = 0;
gdjs.LoadOrSaveLevelCode.GDNewLevelObjects2.length = 0;
gdjs.LoadOrSaveLevelCode.GDLoadLevelObjects1.length = 0;
gdjs.LoadOrSaveLevelCode.GDLoadLevelObjects2.length = 0;
gdjs.LoadOrSaveLevelCode.GDlevelNameObjects1.length = 0;
gdjs.LoadOrSaveLevelCode.GDlevelNameObjects2.length = 0;

gdjs.LoadOrSaveLevelCode.eventsList2(runtimeScene);
gdjs.LoadOrSaveLevelCode.GDNewLevelObjects1.length = 0;
gdjs.LoadOrSaveLevelCode.GDNewLevelObjects2.length = 0;
gdjs.LoadOrSaveLevelCode.GDLoadLevelObjects1.length = 0;
gdjs.LoadOrSaveLevelCode.GDLoadLevelObjects2.length = 0;
gdjs.LoadOrSaveLevelCode.GDlevelNameObjects1.length = 0;
gdjs.LoadOrSaveLevelCode.GDlevelNameObjects2.length = 0;


return;

}

gdjs['LoadOrSaveLevelCode'] = gdjs.LoadOrSaveLevelCode;
