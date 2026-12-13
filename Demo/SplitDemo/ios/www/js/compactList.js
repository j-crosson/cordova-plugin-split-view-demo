
document.addEventListener('deviceready', onDeviceReady, false);

function onDeviceReady() {
    navigator.splashscreen.hide();
    splitview.initChild();
    splitview.message = recievedMessage;
    splitview.action = handleEvents;
    
    doSelected(0,false);
}

function recievedMessage(item)
{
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
    else if (event === splitview.viewEvents.collectionEvent)
    {
        //
        // Keep  TabBar in sync
        //
           
        const jsonMsg = JSON.parse(data);
        if(jsonMsg.id ===  splitview.collectionEvents.selectedListItem)
        {
            let isSectionOne = jsonMsg.select.section < 1;
            let tabItem = 2;
            if (isSectionOne)
            {
                tabItem = 1;
                if (jsonMsg.select.row == 0)
                    tabItem = 0;
            }
            splitview.selectTab(tabItem);
            doSelected(tabItem,false); //don't forward message; message is from destination views
        }
    }
}

function doSelected(item, forward)
{
    let newtext = "Zero";
    let viewProps = "";
    let section = 0;
    let row = 0;
    let scrollPosition = "centeredVertically"

    // The only purpose of "addlProperties" is to support changing the transparency
    // of the tabbar in iOS 18 and earlier.
    // If targeting iOS 26 and later, this has no effect and can be ommitted.
    const addlProperties = ', "tabBarItems":[{"title":"Listen Now", "tag": 0, "hideNavBar": false,"navBar": {"title":"Listen Now","appearance": {"prefersLargeTitles":true }}, "image": {"type": "symbol","name": "play.circle"}},{"title":"Radio", "tag": 1, "hideNavBar": false,"navBar": {"title":"Radio"},"image": {"type": "symbol","name": "dot.radiowaves.left.and.right"}},{"title":"Library", "tag": 2,"hideNavBar": false,"navBar": {"title":"Recently Added","appearance": {"prefersLargeTitles":true}}, "image": {"type": "symbol","name": "rectangle.stack"}}]}';
    
    switch(item)
    {
        case 0:
            section = 0;
            row = 0;
            document.body.style.overflowY = "hidden"
            
                // force bar background to no-scroll appearance in iOS 18 and earlier
                // can be ommitted if targeting iOS 26 and later which ignores this setting
                viewProps ='{ "tabBar": {"tabBarAppearance": {"background": "transparent"} }';
                viewProps += addlProperties;
                splitview.setProperties(viewProps,null,null);
            document.getElementById("radioText").style.display = "none";
            document.getElementById("exitBut").style.display = "block";
            document.getElementById("scrolltext").style.display = "none";
            break;
        case 1:
            section = 0;
            row = 1;
            document.getElementById("radioText").style.display = "block";
            document.getElementById("exitBut").style.display = "none";
            document.getElementById("scrolltext").style.display = "none";
            document.body.style.overflowY = "hidden";
                // force bar background to no-scroll appearance in iOS 18 and earlier
                // can be ommitted if targeting iOS 26 and later which ignores this setting
                viewProps ='{ "tabBar": {"tabBarAppearance": {"background": "transparent"} }';
                viewProps += addlProperties;
                splitview.setProperties(viewProps,null,null);
            break;
        case 2:
            section = 1;
            row = 1;
            document.body.style.overflowY = "scroll";
            document.getElementById("scrolltext").style.display = "block";
            document.getElementById("exitBut").style.display = "none";
            document.getElementById("radioText").style.display = "none";
                // force bar background to default appearance in iOS 18 and earlier
                // can be ommitted if targeting iOS 26 and later which ignores this setting
                viewProps ='{ "tabBar": {"tabBarAppearance": {"background": "default"} }';
                viewProps += addlProperties;
                splitview.setProperties(viewProps,null,null);
            break;
    }
    if(forward)
    {
        let msgJSON = '{"id": "selectListItem", "select": { "section": '+ section +' , "row": '+ row +' ,"scrollPosition": "' + scrollPosition + '" }}';
        splitview.viewAction("setCollectionProperty", ["primary"],[msgJSON]);
        //collection list doesn't generate a selectListItem event when selected programmatically
        //so we need to update secondary view too.
        let msg1JSON = '{"id": "' + splitview.collectionEvents.selectedListItem + '", "select": { "section": '+ section +' , "row": '+ row +' }}';
        splitview.viewAction("fireCollectionEvent", ["secondary"],[msg1JSON]);
    }
}
