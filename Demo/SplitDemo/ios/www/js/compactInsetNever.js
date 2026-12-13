
document.addEventListener('deviceready', onDeviceReady, false);

function onDeviceReady() {
    navigator.splashscreen.hide();
    splitview.initChild();
    splitview.message = recievedMessage;
    splitview.action = handleEvents;
}

function recievedMessage(item)
{
    //
    // Keep  TabBar in sync with two column layout
    //
    let tabItem = parseInt(item,10);
    splitview.selectTab(tabItem);
    doSelected(tabItem,false);
    //don't forward message; message is from destination views
}

function handleEvents(event,data)
{
    //
    // The TabBar sends a string representation of the tag number
    //
    if((event === splitview.viewEvents.tabBarEvent))
    {
        //forward item to keep other views in sync
        doSelected(parseInt(data,10),true);
    }
}

function doSelected(item, forward)
{
    let newtext = "Zero";
    itemString = item.toString();
    if(forward)
    {
        splitview.sendMessage('secondary',itemString,null,null);
        splitview.sendMessage('primary',itemString,null,null);
    }
    let viewProps = "";
    switch(item)
    {
        case 0:
            newtext = "One";
            document.getElementById("scrolltext").style.display = "none";
            document.getElementById("exitButton").style.display = "block";
            document.body.style.overflowY = "hidden"
            // force bar background to no-scroll appearance for pre iOS 26 bars
            viewProps ='{ "tabBar": {"tabBarAppearance": {"background": "transparent"} }';
            viewProps += addlProperties;
            splitview.setProperties(viewProps,null,null);
            break;
        case 1:
            newtext = "Two";
            document.getElementById("scrolltext").style.display = "none";
            document.getElementById("exitButton").style.display = "none";
            document.body.style.overflowY = "hidden"
            // force bar background to no-scroll appearance for pre iOS 26 bars
            viewProps ='{ "tabBar": {"tabBarAppearance": {"background": "transparent"} }';
            viewProps += addlProperties;
            splitview.setProperties(viewProps,null,null);
            break;
        case 2:
            document.body.style.overflowY = "scroll";
            document.getElementById("scrolltext").style.display = "block";
            document.getElementById("exitButton").style.display = "none";
            // force bar background to default appearance for pre iOS 26 bars
            viewProps ='{ "tabBar": {"tabBarAppearance": {"background": "default"} }';
            viewProps += addlProperties;
            splitview.setProperties(viewProps,null,null);
            newtext = "Three";
            break;
    }
    document.getElementById("centertext").textContent=newtext;
}
