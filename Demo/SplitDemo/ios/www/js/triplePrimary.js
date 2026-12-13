
document.addEventListener('deviceready', onDeviceReady, false);

function onDeviceReady()
{
    navigator.splashscreen.hide();
    document.getElementById(0).setAttribute("class","itemSelected");
    splitview.message = recievedMessage;
}

function selectItem(item)
{
  for(let i=0;i<2;i++)
  {
      if(item == i)
          document.getElementById(i).setAttribute("class","itemSelected");
      else
          document.getElementById(i).setAttribute("class","itemButtonChild");
  }
  splitview.sendMessage("supplementary",item.toString(),null,null);
  splitview.display("show","supplementary");
}

function recievedMessage(item)
{
    selectItem(item);
}

function goAway()
{
    splitview.viewAction("dismiss");
}

