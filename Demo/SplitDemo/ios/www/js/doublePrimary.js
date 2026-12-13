
document.addEventListener('deviceready', onDeviceReady, false);

function onDeviceReady()
{
    navigator.splashscreen.hide();
    splitview.message = recievedMessage;
    splitview.action = handleEvents;
}

const  testButtonOptions = ["done","cancel","edit","save","add","compose","reply","action","organize","bookmarks","search","refresh","stop","camera","trash","play","pause","rewind","fastForward","undo","redo"];
let testButtonIndex = -1;
let theSize = testButtonOptions.length - 1;

function selectItem(item)
{
  for(let i=0;i<3;i++)
  {
      if(item == i)
          document.getElementById(i).setAttribute("class","itemSelected");
      else
          document.getElementById(i).setAttribute("class","itemButtonChild");
  }
    splitview.sendMessage("secondary",item.toString(),null,null);
    splitview.display("show","secondary");
}

function recievedMessage(item)
{
    selectItem(item);
}
function handleEvents(event,data)
{
    if((event === splitview.viewEvents.buttonEvent) && (data === "rightTap"))
    {
        if (testButtonIndex++ == theSize)
            testButtonIndex = 0;
        let viewProps ='{ "barButtonRight": {"type":"system","identifier": "rightTap","title":"'+testButtonOptions[testButtonIndex]+'"} }';
        splitview.setProperties(viewProps,null,null);
    }
}

function goAway()
{
    splitview.viewAction("dismiss");
}
