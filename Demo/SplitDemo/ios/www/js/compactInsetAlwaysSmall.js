document.addEventListener('deviceready', onDeviceReady, false);


// The only purpose of "addlProperties" is to support changing the transparency
// of the tabbar in iOS 18 and earlier.
// If targeting iOS 26 and later, this has no effect and can be ommitted.
const addlProperties = ', "tabBarItems":[{"title":"title1", "tag": 0, "hideNavBar": false,"navBar": {"title":"Item1","appearance": {"prefersLargeTitles":false }}, "image": {"type": "symbol","name": "1.circle"}},{"title":"title2", "tag": 1, "hideNavBar": false,"navBar": {"title":"Item2","appearance": {"prefersLargeTitles":false}},"image": {"type": "symbol","name": "2.circle"}},{"title":"title3", "tag": 2,"hideNavBar": false,"navBar": {"title":"Item3","appearance": {"prefersLargeTitles":false}}, "image": {"type": "symbol","name": "3.circle"}}]}'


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
            document.getElementById("exitButton").style.visibility = "visible";
            document.body.style.overflowY = "hidden"
                // force bar background to no-scroll appearance in iOS 18 and earlier
                // can be ommitted if targeting iOS 26 and later which ignores this setting
                viewProps ='{ "tabBar": {"tabBarAppearance": {"background": "transparent"} }';
                viewProps += addlProperties;
                splitview.setProperties(viewProps,null,null);
            break;
        case 1:
            newtext = "Two";
            document.getElementById("scrolltext").style.display = "none";
            document.getElementById("exitButton").style.visibility = "hidden";
            document.body.style.overflowY = "hidden"
                // force bar background to no-scroll appearance in iOS 18 and earlier
                // can be ommitted if targeting iOS 26 and later which ignores this setting
                viewProps ='{ "tabBar": {"tabBarAppearance": {"background": "transparent"} }';
                viewProps += addlProperties;
                splitview.setProperties(viewProps,null,null);
            break;
        case 2:
            document.body.style.overflowY = "scroll";
            document.getElementById("scrolltext").style.display = "block";
            document.getElementById("exitButton").style.visibility = "hidden";
                // force bar background to default (non-transparent) appearance in iOS 18 and earlier
                // can be ommitted if targeting iOS 26 and later which ignores this setting
                viewProps ='{ "tabBar": {"tabBarAppearance": {"background": "default"} }';
                viewProps += addlProperties;
                splitview.setProperties(viewProps,null,null);
            newtext = "Three";
            break;
    }
    document.getElementById("centertext").textContent=newtext;
}
