document.addEventListener('deviceready', onDeviceReady, false);
const viewer = document.querySelector('#json');

let JSONData = [];

function onDeviceReady()
{
    navigator.splashscreen.hide();
    splitview.initChild();
    splitview.message = recievedMessage;
    splitview.action = handleEvents;
    
    JSONData[0] =
        [
        {"fullscreen":true,"primaryURL":"doublePrimary.html","secondaryURL":"doubleSecondary.html", "style":"doubleColumn","topColumnForCollapsingToProposedTopColumn":"primary", "preferredSplitBehavior":"tile","preferredDisplayMode":"oneBesideSecondary","primaryEdge":"leading","backgroundColor":[228,228,228,1]},
    
        {"barButtonRight": {"type":"text","title":"Tap Me","identifier": "rightTap"}, "navBarProperties": {"title":"Primary", "topEdgeEffectStyle": "soft","prefersLargeTitles": true}},
        
        {"navBarProperties": {"title":"Secondary", "topEdgeEffectStyle": "soft","prefersLargeTitles": true}}
        ];
    JSONData[1] =
        [
        {"fullscreen":true,"primaryURL":"triplePrimary.html","topColumnForCollapsingToProposedTopColumn":"primary","showsSecondaryOnlyButton":true,"preferredDisplayMode":"twoBesideSecondary","secondaryURL":"tripleSecondary.html","style":"tripleColumn","supplementaryURL":"tripleSupplementary.html","tintColor":[1,255,3,1],"backgroundColor":[228,228,228,1]},
        
        {"navBarProperties": {"title":"Primary", "topEdgeEffectStyle": "soft","prefersLargeTitles": true}},
        
        {"preventHorizScroll":true,"horizScrollBarInvisible":true,"navBarProperties": {"title":"Secondary", "topEdgeEffectStyle": "soft","prefersLargeTitles": true}},
        
        {"navBarProperties": {"title":"Supplementary", "topEdgeEffectStyle": "soft","prefersLargeTitles": true}}
        ];

    JSONData[2] =
        [
        {"fullscreen":true, "primaryURL":"doublePrimary.html", "viewConfig": {"primary": "collectionList" },"secondaryURL":"collectionSecondary.html", "style":"doubleColumn", "preferredSplitBehavior":"tile", "usesCompact":true, "preferredDisplayMode":"oneBesideSecondary", "primaryEdge":"leading","backgroundColor":[228,228,228,1]},
        
        { "navBarProperties": {"title":"Not Music","prefersLargeTitles": true}, "views": {"primaryCollection": { "config": {"initialSection": 0, "initialRow": 0, "messageTargets": ["compact", "secondary"]}, "sections":[{"listItems":[{"listImage": {"type": "symbol","name": "play.circle"},"listText": "Listen Now" },{"listImage": {"type": "symbol","name": "dot.radiowaves.left.and.right"},"listText": "Radio" },{"listImage": {"type": "symbol","name": "magnifyingglass"},"listText": "Search" }]},{"header": "Library", "listItems":[{"listImage": {"type": "symbol","name": "clock"},"listText": "Recently Added" },{"listImage": {"type": "symbol","name": "music.mic"},"listText": "Artists" },{"listImage": {"type": "symbol","name": "rectangle.stack"},"listText": "Albums" }]},{"header": "Playlists", "listItems":[{"listImage": {"type": "symbol","name": "square.grid.3x3"},"listText": "All Playlists" },{"listImage": {"type": "symbol","name": "music.note.list"},"listText": "Playlist 1" },{"listImage": {"type": "symbol","name": "music.note.list"},"listText": "Playlist 2" },{"listImage": {"type": "symbol","name": "music.note.list"},"listText": "Playlist 3" },{"listImage": {"type": "symbol","name": "music.note.list"},"listText": "Playlist 4" },{"listImage": {"type": "symbol","name": "music.note.list"},"listText": "Playlist 5" },{"listImage": {"type": "symbol","name": "music.note.list"},"listText": "Playlist 6" },{"listImage": {"type": "symbol","name": "music.note.list"},"listText": "Playlist 7" },{"listImage": {"type": "symbol","name": "music.note.list"},"listText": "Playlist 8" },{"listImage": {"type": "symbol","name": "music.note.list"},"listText": "Playlist 9" },{"listImage": {"type": "symbol","name": "music.note.list"},"listText": "Playlist 10" },{"listImage": {"type": "symbol","name": "music.note.list"},"listText": "Playlist 11" },{"listImage": {"type": "symbol","name": "music.note.list"},"listText": "Playlist 12" },{"listImage": {"type": "symbol","name": "music.note.list"},"listText": "Playlist 13" },{"listImage": {"type": "symbol","name": "music.note.list"},"listText": "Playlist 14" },{"listImage": {"type": "symbol","name": "music.note.list"},"listText": "Playlist 15" },{"listImage": {"type": "symbol","name": "music.note.list"},"listText": "Playlist 16" },{"listImage": {"type": "symbol","name": "music.note.list"},"listText": "Playlist 17" },{"listImage": {"type": "symbol","name": "music.note.list"},"listText": "Playlist 18" },{"listImage": {"type": "symbol","name": "music.note.list"},"listText": "Playlist 19" },{"listImage": {"type": "symbol","name": "music.note.list"},"listText": "Playlist 20" },{"listImage": {"type": "symbol","name": "music.note.list"},"listText": "Playlist 21" },{"listImage": {"type": "symbol","name": "music.note.list"},"listText": "Playlist 22" },{"listImage": {"type": "symbol","name": "music.note.list"},"listText": "Playlist 23" }]} ]}}},
        
        {"navBarProperties": {"title":"Secondary", "topEdgeEffectStyle": "soft","prefersLargeTitles": true}, "barButtonRight": {"type": "image", "menuType": "menu", "identifier": ".0", "image": {"type": "symbol","name": "dice"},"menuTitle": "Menu", "menuElements": [{"title":"none","identifier": "1","menuImage": {"type": "symbol","name": "dice","symbolConfig":[{"type":"scale","value":"large"}]}},{"title":"bottom","identifier": "2","menuImage": {"type": "symbol","name": "dice","symbolConfig":[{"type":"weight","value":"bold"}]}},{"title":"top","identifier": "3","menuImage": {"type": "symbol","name": "dice","symbolConfig":[{"type":"scale","value":"large"},{"type":"weight","value":"bold"}]}},{"title":"centered","identifier": "4","menuImage": {"type": "symbol","name": "dice"}} ,{"title":"Exit","identifier": "5","menuImage": {"type": "symbol","name": "flame.fill"}, "attributes": ["destructive"]} ]}},
        
        {"compactURL":"compactList.html", "contentInsetAdjustmentBehavior":"always", "tabBar": {"tabBarAppearance": {"background": "transparent"} },  "tabBarItems":[{"title":"Listen Now", "tag": 0, "hideNavBar": false,"navBarProperties": {"title":"Listen Now", "topEdgeEffectStyle": "soft","prefersLargeTitles": true},"image": {"type": "symbol","name": "play.circle"}},{"title":"Radio", "tag": 1, "hideNavBar": false,"navBarProperties": {"title":"Radio", "topEdgeEffectStyle": "soft"},"image": {"type": "symbol","name": "dot.radiowaves.left.and.right"}},{"title":"Library", "tag": 2,"hideNavBar": false,"navBarProperties": {"title":"Recently Added","prefersLargeTitles": true}, "image": {"type": "symbol","name": "rectangle.stack"}}], "preventHorizScroll":true, "horizScrollBarInvisible":true,   "backgroundColor":[228,228,228,1]}
        ];

    JSONData[3] =
        [
        {"fullscreen":true,"primaryURL":"compactPrimaryInsetNever.html","secondaryURL":"compactSecondaryInsetNever.html", "style":"doubleColumn", "preferredSplitBehavior":"automatic","preferredDisplayMode":"oneOverSecondary","usesCompact":true, "backgroundColor":[228,228,228,1]},
        
        {"navBarProperties": {"title":"Primary", "topEdgeEffectStyle": "soft","prefersLargeTitles": true}},
        
        {"navBarProperties": {"title":"Secondary", "topEdgeEffectStyle": "soft", "prefersLargeTitles": true, "barMinimization":"never"},"preventHorizScroll":true,"horizScrollBarInvisible":true},
        
        {"compactURL":"compactInsetNever.html", "tabBar": {"tabBarAppearance": {"background": "transparent"} },  "tabBarItems":[{"title":"title1", "tag": 0, "hideNavBar": false,"navBarProperties": {"title":"Item1", "topEdgeEffectStyle": "soft","prefersLargeTitles": true}, "image": {"type": "symbol","name": "1.circle"}},{"title":"title2", "tag": 1, "hideNavBar": false,"navBarProperties": {"title":"Item2", "topEdgeEffectStyle": "soft","prefersLargeTitles": true},"image": {"type": "symbol","name": "2.circle"}},{"title":"title3", "tag": 2,"hideNavBar": false,"navBarProperties": {"title":"Item3", "topEdgeEffectStyle": "soft","prefersLargeTitles": true}, "image": {"type": "symbol","name": "3.circle"}}], "backgroundColor":[228,228,228,1]}
        ];
    
    JSONData[4] =
        [
        {"fullscreen":true, "primaryURL":"compactPrimaryInsetAlways.html", "secondaryURL":"compactSecondaryInsetAlways.html","style":"doubleColumn", "preferredSplitBehavior":"automatic","preferredDisplayMode":"oneOverSecondary","usesCompact":true, "backgroundColor":[228,228,228,1]},
        
        {"contentInsetAdjustmentBehavior":"always", "navBarProperties": {"title":"Primary","prefersLargeTitles": true}},
        
        {"navBarProperties": {"title":"Secondary", "prefersLargeTitles": true,"barMinimization":"never"},"contentInsetAdjustmentBehavior":"always", "preventHorizScroll":true,"horizScrollBarInvisible":true},
        
        {"compactURL":"compactInsetAlways.html", "contentInsetAdjustmentBehavior":"always", "tabBar": {"tabBarAppearance": {"background": "transparent"} },   "tabBarItems":[{"title":"title1", "tag": 0, "hideNavBar": false,"navBarProperties": {"title":"Item1","prefersLargeTitles": true}, "image": {"type": "symbol","name": "1.circle"}},{"title":"title2", "tag": 1, "hideNavBar": false,"navBarProperties": {"title":"Item2","prefersLargeTitles": true},"image": {"type": "symbol","name": "2.circle"}},{"title":"title3", "tag": 2,"hideNavBar": false,"navBarProperties": {"title":"Item3","prefersLargeTitles": true}, "image": {"type": "symbol","name": "3.circle"}}], "backgroundColor":[228,228,228,1]}

        ];

    JSONData[5] =
        [
        {"fullscreen":true,"primaryURL":"compactPrimaryInsetNever.html","secondaryURL":"compactSecondaryNoBar.html","style":"doubleColumn", "preferredSplitBehavior":"automatic","preferredDisplayMode":"oneOverSecondary","usesCompact":true, "backgroundColor":[228,228,228,1]},

        {"hideNavigationBar":true},
                              
        {"preventHorizScroll":true,"horizScrollBarInvisible":true, "hideNavigationBar":true},

        {"compactURL":"compactInsetNeverNoBar.html", "preventHorizScroll":true,"horizScrollBarInvisible":true, "tabBar": {"tabBarAppearance": {"background": "transparent"} },  "tabBarItems":[{"title":"title1", "tag": 0, "hideNavBar": true, "image": {"type": "symbol","name": "1.circle"}},{"title":"title2", "tag": 1, "hideNavBar": true,"image": {"type": "symbol","name": "2.circle"}},{"title":"title3", "tag": 2,"hideNavBar": true,"image": {"type": "symbol","name": "3.circle"}}], "backgroundColor":[228,228,228,1]}

        ];

    JSONData[6] =
        [
        {"fullscreen":true,"primaryURL":"compactPrimaryInsetAlways.html","secondaryURL":"compactSecondaryInsetAlways.html", "style":"doubleColumn", "preferredSplitBehavior":"tile","preferredDisplayMode":"oneBesideSecondary","usesCompact":true, "backgroundColor":[228,228,228,1]},

        {"contentInsetAdjustmentBehavior":"always","navBarProperties": {"title":"Primary"}},
        
        {"navBarProperties": {"title":"Secondary", "barMinimization":"never"},"contentInsetAdjustmentBehavior":"always","preventHorizScroll":true,"horizScrollBarInvisible":true},
                              

        {"compactURL":"compactInsetAlwaysSmall.html", "contentInsetAdjustmentBehavior":"always", "preventHorizScroll":true,"horizScrollBarInvisible":true, "tabBar": {"tabBarAppearance": {"background": "transparent"} },  "tabBarItems":[{"title":"title1", "tag": 0, "hideNavBar": false,"navBarProperties": {"title":"Item1"}, "image": {"type": "symbol","name": "1.circle"}},{"title":"title2", "tag": 1, "hideNavBar": false,"navBarProperties": {"title":"Item2"},"image": {"type": "symbol","name": "2.circle"}},{"title":"title3", "tag": 2,"hideNavBar": false,"navBarProperties": {"title":"Item3"}, "image": {"type": "symbol","name": "3.circle"}}], "backgroundColor":[228,228,228,1]}
        ];
    JSONData[7] =
        [
        {"fullscreen":true,"primaryURL":"compactPrimaryTransparent.html","secondaryURL":"compactSecondaryTransparent.html", "style":"doubleColumn", "preferredSplitBehavior":"automatic","preferredDisplayMode":"oneOverSecondary","usesCompact":true, "backgroundColor":[228,228,228,1]},
        
        {"opaque": false, "navBarProperties": {"title":"Primary", "topEdgeEffectStyle": "soft","prefersLargeTitles": true}, "backgroundColor":[206,233,232,1]},
        
        {"preventHorizScroll":true,"horizScrollBarInvisible":true ,"navBarProperties": {"title":"Secondary", "topEdgeEffectStyle": "soft","barMinimization":"never","prefersLargeTitles": true},"backgroundColor":[228,228,228,1]},
        
        {"compactURL":"compactInsetNever.html", "tabBar": {"tabBarAppearance": {"background": "transparent"} },  "tabBarItems":[{"title":"title1", "tag": 0, "hideNavBar": false,"navBarProperties": {"title":"Item1", "topEdgeEffectStyle": "soft","prefersLargeTitles": true}, "image": {"type": "symbol","name": "1.circle"}},{"title":"title2", "tag": 1, "hideNavBar": false,"navBarProperties": {"title":"Item2", "topEdgeEffectStyle": "soft","prefersLargeTitles": true},"image": {"type": "symbol","name": "2.circle"}},{"title":"title3", "tag": 2,"hideNavBar": false,"navBarProperties": {"title":"Item3", "topEdgeEffectStyle": "soft","prefersLargeTitles": true}, "image": {"type": "symbol","name": "3.circle"}}], "backgroundColor":[228,228,228,1]}
        ];

}

function recievedMessage(item)
{
}


//sections without header start at zero otherwise header is zeroth entry
function displaySelection(row,section)
{
    splitview.display("show","secondary");
    let rowNumber = (section == 0)? row + 1 : row
     document.querySelector('#json').data =  JSONData[section - 1][row -1];
     window.scrollTo(0,0);
}


function handleEvents(event,data)
{
    if (event === splitview.viewEvents.buttonEvent)
    {
        
        let row = 0;
        let section = 0;
        let scrollPosition = "none"

        switch (data)
        {
            case "1":
                viewer.expandAll();
                break;
            case "2":
                viewer.collapseAll();
                window.scrollTo(0,0);
                break;
            case "5":
                splitview.viewAction("dismiss");
                break;
        }
        
        let msgJSON = '{"id": "selectListItem", "select": { "section": '+ section +' , "row": '+ row +' ,"scrollPosition": "' + scrollPosition + '" }}';
        
        displaySelection(row,section);
        splitview.viewAction("setCollectionProperty", ["primary"],[msgJSON]);
        
        //collection list doesn't generate a selectListItem event when selected programmatically
        //so we need to update compact view too.
        let msg1JSON = '{"id": "' + splitview.collectionEvents.selectedListItem + '", "select": { "section": '+ section +' , "row": '+ row +' }}';
        splitview.viewAction("fireCollectionEvent", ["compact"],[msg1JSON]);

    }
    else if (event === splitview.viewEvents.collectionEvent) //listItemSelected
    {
        const jsonMsg = JSON.parse(data);
        if(jsonMsg.id ===  splitview.collectionEvents.selectedListItem)
            displaySelection( jsonMsg.select.row,jsonMsg.select.section);
    }
}
