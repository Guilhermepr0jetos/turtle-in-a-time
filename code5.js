gdjs.RedeemCode = {};
gdjs.RedeemCode.localVariables = [];
gdjs.RedeemCode.GDRedeem_9595key1Objects1= [];
gdjs.RedeemCode.GDRedeem_9595key1Objects2= [];
gdjs.RedeemCode.GDRedeem_9595key2Objects1= [];
gdjs.RedeemCode.GDRedeem_9595key2Objects2= [];
gdjs.RedeemCode.GDRedeem_9595key3Objects1= [];
gdjs.RedeemCode.GDRedeem_9595key3Objects2= [];
gdjs.RedeemCode.GDRedeem_9595key4Objects1= [];
gdjs.RedeemCode.GDRedeem_9595key4Objects2= [];
gdjs.RedeemCode.GDRedeem_9595key5Objects1= [];
gdjs.RedeemCode.GDRedeem_9595key5Objects2= [];
gdjs.RedeemCode.GDKEYObjects1= [];
gdjs.RedeemCode.GDKEYObjects2= [];
gdjs.RedeemCode.GDRedeemObjects1= [];
gdjs.RedeemCode.GDRedeemObjects2= [];
gdjs.RedeemCode.GDDebugObjects1= [];
gdjs.RedeemCode.GDDebugObjects2= [];


gdjs.RedeemCode.asyncCallback15736076 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.RedeemCode.localVariables);
gdjs.RedeemCode.localVariables.length = 0;
}
gdjs.RedeemCode.eventsList0 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.RedeemCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtsExt__AdvancedHTTP__ExecuteRequest.func(runtimeScene, "store", runtimeScene.getScene().getVariables().getFromIndex(1), null), (runtimeScene) => (gdjs.RedeemCode.asyncCallback15736076(runtimeScene, asyncObjectsList)));
}
}

}


};gdjs.RedeemCode.asyncCallback15763420 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.RedeemCode.localVariables);
gdjs.copyArray(runtimeScene.getObjects("Debug"), gdjs.RedeemCode.GDDebugObjects2);
{for(var i = 0, len = gdjs.RedeemCode.GDDebugObjects2.length ;i < len;++i) {
    gdjs.RedeemCode.GDDebugObjects2[i].getBehavior("Text").setText("Debug: " + runtimeScene.getScene().getVariables().getFromIndex(2).getAsString());
}
}gdjs.RedeemCode.localVariables.length = 0;
}
gdjs.RedeemCode.eventsList1 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.RedeemCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtsExt__AdvancedHTTP__ReadResponseText.func(runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(1), runtimeScene.getScene().getVariables().getFromIndex(2), null), (runtimeScene) => (gdjs.RedeemCode.asyncCallback15763420(runtimeScene, asyncObjectsList)));
}
}

}


};gdjs.RedeemCode.asyncCallback15765924 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.RedeemCode.localVariables);
gdjs.copyArray(runtimeScene.getObjects("Debug"), gdjs.RedeemCode.GDDebugObjects2);
{for(var i = 0, len = gdjs.RedeemCode.GDDebugObjects2.length ;i < len;++i) {
    gdjs.RedeemCode.GDDebugObjects2[i].getBehavior("Text").setText("Debug: " + runtimeScene.getScene().getVariables().getFromIndex(2).getAsString());
}
}gdjs.RedeemCode.localVariables.length = 0;
}
gdjs.RedeemCode.eventsList2 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.RedeemCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtsExt__AdvancedHTTP__ReadResponseText.func(runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(1), runtimeScene.getScene().getVariables().getFromIndex(2), null), (runtimeScene) => (gdjs.RedeemCode.asyncCallback15765924(runtimeScene, asyncObjectsList)));
}
}

}


};gdjs.RedeemCode.eventsList3 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtsExt__AdvancedHTTP__CreateRequest.func(runtimeScene, "store", "https://hook.us2.make.com/uxxejg3ja3m495elbxak94hzbaa3uf6h", null);
}{gdjs.evtsExt__AdvancedHTTP__SetRequestMethod.func(runtimeScene, "store", "POST", null);
}{gdjs.evtsExt__AdvancedHTTP__SetRequestHeader.func(runtimeScene, "application/json", "store", "Content-Type", null);
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("Redeem"), gdjs.RedeemCode.GDRedeemObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.RedeemCode.GDRedeemObjects1.length;i<l;++i) {
    if ( gdjs.RedeemCode.GDRedeemObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.RedeemCode.GDRedeemObjects1[k] = gdjs.RedeemCode.GDRedeemObjects1[i];
        ++k;
    }
}
gdjs.RedeemCode.GDRedeemObjects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("KEY"), gdjs.RedeemCode.GDKEYObjects1);
gdjs.copyArray(runtimeScene.getObjects("Redeem_key1"), gdjs.RedeemCode.GDRedeem_9595key1Objects1);
gdjs.copyArray(runtimeScene.getObjects("Redeem_key2"), gdjs.RedeemCode.GDRedeem_9595key2Objects1);
gdjs.copyArray(runtimeScene.getObjects("Redeem_key3"), gdjs.RedeemCode.GDRedeem_9595key3Objects1);
gdjs.copyArray(runtimeScene.getObjects("Redeem_key4"), gdjs.RedeemCode.GDRedeem_9595key4Objects1);
gdjs.copyArray(runtimeScene.getObjects("Redeem_key5"), gdjs.RedeemCode.GDRedeem_9595key5Objects1);
{runtimeScene.getScene().getVariables().getFromIndex(0).getChild("giftcardtodelete").setString((( gdjs.RedeemCode.GDKEYObjects1.length === 0 ) ? "" :gdjs.RedeemCode.GDKEYObjects1[0].getBehavior("Text").getText()));
}{runtimeScene.getScene().getVariables().getFromIndex(0).getChild("fetchkey").setString((( gdjs.RedeemCode.GDRedeem_9595key1Objects1.length === 0 ) ? "" :gdjs.RedeemCode.GDRedeem_9595key1Objects1[0].getBehavior("Text").getText()));
}{runtimeScene.getScene().getVariables().getFromIndex(0).getChild("fetchkey2").setString((( gdjs.RedeemCode.GDRedeem_9595key2Objects1.length === 0 ) ? "" :gdjs.RedeemCode.GDRedeem_9595key2Objects1[0].getBehavior("Text").getText()));
}{runtimeScene.getScene().getVariables().getFromIndex(0).getChild("fetchkey3").setString((( gdjs.RedeemCode.GDRedeem_9595key3Objects1.length === 0 ) ? "" :gdjs.RedeemCode.GDRedeem_9595key3Objects1[0].getBehavior("Text").getText()));
}{runtimeScene.getScene().getVariables().getFromIndex(0).getChild("fetchkey4").setString((( gdjs.RedeemCode.GDRedeem_9595key4Objects1.length === 0 ) ? "" :gdjs.RedeemCode.GDRedeem_9595key4Objects1[0].getBehavior("Text").getText()));
}{runtimeScene.getScene().getVariables().getFromIndex(0).getChild("fetchkey5").setString((( gdjs.RedeemCode.GDRedeem_9595key5Objects1.length === 0 ) ? "" :gdjs.RedeemCode.GDRedeem_9595key5Objects1[0].getBehavior("Text").getText()));
}{gdjs.evtsExt__AdvancedHTTP__SetJSONRequestBody.func(runtimeScene, "store", runtimeScene.getScene().getVariables().getFromIndex(0), null);
}
{ //Subevents
gdjs.RedeemCode.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtsExt__AdvancedHTTP__ResponseSuccess.func(runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(1), null));
if (isConditionTrue_0) {

{ //Subevents
gdjs.RedeemCode.eventsList1(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtsExt__AdvancedHTTP__ResponseSuccess.func(runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(1), null);
if (isConditionTrue_0) {

{ //Subevents
gdjs.RedeemCode.eventsList2(runtimeScene);} //End of subevents
}

}


};

gdjs.RedeemCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.RedeemCode.GDRedeem_9595key1Objects1.length = 0;
gdjs.RedeemCode.GDRedeem_9595key1Objects2.length = 0;
gdjs.RedeemCode.GDRedeem_9595key2Objects1.length = 0;
gdjs.RedeemCode.GDRedeem_9595key2Objects2.length = 0;
gdjs.RedeemCode.GDRedeem_9595key3Objects1.length = 0;
gdjs.RedeemCode.GDRedeem_9595key3Objects2.length = 0;
gdjs.RedeemCode.GDRedeem_9595key4Objects1.length = 0;
gdjs.RedeemCode.GDRedeem_9595key4Objects2.length = 0;
gdjs.RedeemCode.GDRedeem_9595key5Objects1.length = 0;
gdjs.RedeemCode.GDRedeem_9595key5Objects2.length = 0;
gdjs.RedeemCode.GDKEYObjects1.length = 0;
gdjs.RedeemCode.GDKEYObjects2.length = 0;
gdjs.RedeemCode.GDRedeemObjects1.length = 0;
gdjs.RedeemCode.GDRedeemObjects2.length = 0;
gdjs.RedeemCode.GDDebugObjects1.length = 0;
gdjs.RedeemCode.GDDebugObjects2.length = 0;

gdjs.RedeemCode.eventsList3(runtimeScene);
gdjs.RedeemCode.GDRedeem_9595key1Objects1.length = 0;
gdjs.RedeemCode.GDRedeem_9595key1Objects2.length = 0;
gdjs.RedeemCode.GDRedeem_9595key2Objects1.length = 0;
gdjs.RedeemCode.GDRedeem_9595key2Objects2.length = 0;
gdjs.RedeemCode.GDRedeem_9595key3Objects1.length = 0;
gdjs.RedeemCode.GDRedeem_9595key3Objects2.length = 0;
gdjs.RedeemCode.GDRedeem_9595key4Objects1.length = 0;
gdjs.RedeemCode.GDRedeem_9595key4Objects2.length = 0;
gdjs.RedeemCode.GDRedeem_9595key5Objects1.length = 0;
gdjs.RedeemCode.GDRedeem_9595key5Objects2.length = 0;
gdjs.RedeemCode.GDKEYObjects1.length = 0;
gdjs.RedeemCode.GDKEYObjects2.length = 0;
gdjs.RedeemCode.GDRedeemObjects1.length = 0;
gdjs.RedeemCode.GDRedeemObjects2.length = 0;
gdjs.RedeemCode.GDDebugObjects1.length = 0;
gdjs.RedeemCode.GDDebugObjects2.length = 0;


return;

}

gdjs['RedeemCode'] = gdjs.RedeemCode;
