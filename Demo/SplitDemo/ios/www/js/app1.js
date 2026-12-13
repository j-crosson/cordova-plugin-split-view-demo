//
// pre iOS 14 Split View.  Not for new code
//
document.addEventListener('deviceready', onDeviceReady, false);

function onDeviceReady() {
    navigator.splashscreen.hide();
    splitview.message = recievedMessage;
}

function selectItem(item)
{
  for(let i=0;i<3;i++)
  {
      if(item == i)
          document.getElementById(i).setAttribute("class","itemSelected");
      else
          document.getElementById(i).setAttribute("class","itemButtonChild");
  }
  splitview.primaryItemSelected(item.toString());
}

function recievedMessage(item)
{
    selectItem(item);
}
