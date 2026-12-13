
document.addEventListener('deviceready', onDeviceReady, false);
var itemSelected = false;
let newtext = "Zero";

function onDeviceReady()
{
    navigator.splashscreen.hide();
    splitview.initChild();
    splitview.message = recievedMessage;
    splitview.action = handleEvents;
}

function recievedMessage(item)
{
    if (!itemSelected)
    {
        itemSelected = true;
    }

    switch(item)
    {
        case '0':
            newtext = "One";
            break;
        case '1':
            newtext = "Two";
            break;
        case '2':
            newtext = "Three";
            break;
    }
    document.getElementById("centertext").textContent=newtext;
}


function handleEvents(event,data)
{
    if (event === splitview.viewEvents.buttonEvent)
    {
        document.getElementById("centertext").textContent=newtext+data;
    }    
}
