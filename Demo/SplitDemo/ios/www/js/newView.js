
function noMove(e) {
    e.preventDefault();
}

function showOptions(show)
{
    window.scrollTo(0,0);
    document.getElementById("deviceready").style.display = show ? "none" : "block";
    document.getElementById("taboptions").style.display = show ? "block" : "none";
    if (show) {
        document.addEventListener("touchmove",noMove, { passive: false });
    } else {
        document.removeEventListener('touchmove', noMove);
    }
}

function selectOption()
{
    doViewWeb(document.querySelector('input[name="options"]:checked').value)
}

function doViewWeb(option)
{
   {
       let redBackground = 228;
       let greenBackground = 228;
       let blueBackground = 228;
       let clearRed = 206;
       let clearGreen = 233;
       let clearBlue = 232;
       if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches)
       {
           // is dark
           redBackground = 30;
           greenBackground = 30;
           blueBackground = 30;
           clearRed = 22;
           clearGreen = 22;
           clearBlue = 23;
       }
       let viewPropJSON;
       let viewPropCompact;
       let viewPropPrimary;
       let viewPropSecondary;
       let viewPropSup;

       //
       // see View JSON demo to view demo JSON
       //
       switch (option)
       {
           case 0: //test
               viewPropJSON = '{"primaryTitle":"Primary", "secondaryTitle":"Secondary","fullscreen":true, "Style":"doubleColumn","backgroundColor":[' + redBackground+','+ greenBackground+ ',' + blueBackground+ ',' + '1]}';
               break;
           case "two-column": //double column
               viewPropJSON = '{ "fullscreen":true,"primaryURL":"doublePrimary.html","secondaryURL":"doubleSecondary.html", "style":"doubleColumn","topColumnForCollapsingToProposedTopColumn":"primary", "preferredSplitBehavior":"tile","preferredDisplayMode":"oneBesideSecondary","primaryEdge":"leading","backgroundColor":[' + redBackground+','+ greenBackground+ ',' + blueBackground+ ',' + '1]}';
               viewPropPrimary ='{ "barButtonRight": {"type":"text","title":"Tap Me","identifier": "rightTap"}, "navBarProperties": {"topEdgeEffectStyle": "soft","prefersLargeTitles": true}}';
               //Demo left button
               //viewPropPrimary ='{ "barButtonRight": {"type":"text","title":"Tap Me","identifier": "rightTap"},"barButtonLeft": {"type":"text","title":"Left"} }';
               viewPropSecondary='{"navBarProperties": {"title":"Secondary", "topEdgeEffectStyle": "soft"}}';
               viewPropCompact = null;
               break;
           case "three-column": //triple column
               viewPropJSON = '{"fullscreen":true,"primaryURL":"triplePrimary.html","topColumnForCollapsingToProposedTopColumn":"primary","showsSecondaryOnlyButton":true,"preferredDisplayMode":"twoBesideSecondary","secondaryURL":"tripleSecondary.html","style":"tripleColumn","supplementaryURL":"tripleSupplementary.html","tintColor":[1,255,3,1],"backgroundColor":[' + redBackground+','+ greenBackground+ ',' + blueBackground+ ',' + '1]}';
               viewPropPrimary = '{"navBarProperties": {"title":"Primary", "topEdgeEffectStyle": "soft","prefersLargeTitles": true}}';
               viewPropSecondary = '{"preventHorizScroll":true,"horizScrollBarInvisible":true,"navBarProperties": {"title":"Secondary", "topEdgeEffectStyle": "soft"}}';
               viewPropCompact = null;
               viewPropSup = '{"navBarProperties": {"title":"Supplementary", "topEdgeEffectStyle": "soft"}}';
               break;
           case "native-list": //native list, double column
               viewPropJSON = '{"fullscreen":true, "primaryURL":"doublePrimary.html", "viewConfig": {"primary": "collectionList" },"secondaryURL":"collectionSecondary.html", "style":"doubleColumn", "preferredSplitBehavior":"tile", "usesCompact":true, "preferredDisplayMode":"oneBesideSecondary", "primaryEdge":"leading","backgroundColor":[' + redBackground+','+ greenBackground+ ',' + blueBackground+ ',' + '1]}';
               viewPropPrimary ='{ "navBarProperties": {"title":"Not Music","prefersLargeTitles": true}, "views": {"primaryCollection": { "config": {"initialSection": 0, "initialRow": 0, "messageTargets": ["compact", "secondary"]}, "sections":[{"listItems":[{"listImage": {"type": "symbol","name": "play.circle"},"listText": "Listen Now" },{"listImage": {"type": "symbol","name": "dot.radiowaves.left.and.right"},"listText": "Radio" },{"listImage": {"type": "symbol","name": "magnifyingglass"},"listText": "Search" }]},{"header": "Library", "listItems":[{"listImage": {"type": "symbol","name": "clock"},"listText": "Recently Added" },{"listImage": {"type": "symbol","name": "music.mic"},"listText": "Artists" },{"listImage": {"type": "symbol","name": "rectangle.stack"},"listText": "Albums" }]},{"header": "Playlists", "listItems":[{"listImage": {"type": "symbol","name": "square.grid.3x3"},"listText": "All Playlists" },{"listImage": {"type": "symbol","name": "music.note.list"},"listText": "Playlist 1" },{"listImage": {"type": "symbol","name": "music.note.list"},"listText": "Playlist 2" },{"listImage": {"type": "symbol","name": "music.note.list"},"listText": "Playlist 3" },{"listImage": {"type": "symbol","name": "music.note.list"},"listText": "Playlist 4" },{"listImage": {"type": "symbol","name": "music.note.list"},"listText": "Playlist 5" },{"listImage": {"type": "symbol","name": "music.note.list"},"listText": "Playlist 6" },{"listImage": {"type": "symbol","name": "music.note.list"},"listText": "Playlist 7" },{"listImage": {"type": "symbol","name": "music.note.list"},"listText": "Playlist 8" },{"listImage": {"type": "symbol","name": "music.note.list"},"listText": "Playlist 9" },{"listImage": {"type": "symbol","name": "music.note.list"},"listText": "Playlist 10" },{"listImage": {"type": "symbol","name": "music.note.list"},"listText": "Playlist 11" },{"listImage": {"type": "symbol","name": "music.note.list"},"listText": "Playlist 12" },{"listImage": {"type": "symbol","name": "music.note.list"},"listText": "Playlist 13" },{"listImage": {"type": "symbol","name": "music.note.list"},"listText": "Playlist 14" },{"listImage": {"type": "symbol","name": "music.note.list"},"listText": "Playlist 15" },{"listImage": {"type": "symbol","name": "music.note.list"},"listText": "Playlist 16" },{"listImage": {"type": "symbol","name": "music.note.list"},"listText": "Playlist 17" },{"listImage": {"type": "symbol","name": "music.note.list"},"listText": "Playlist 18" },{"listImage": {"type": "symbol","name": "music.note.list"},"listText": "Playlist 19" },{"listImage": {"type": "symbol","name": "music.note.list"},"listText": "Playlist 20" },{"listImage": {"type": "symbol","name": "music.note.list"},"listText": "Playlist 21" },{"listImage": {"type": "symbol","name": "music.note.list"},"listText": "Playlist 22" },{"listImage": {"type": "symbol","name": "music.note.list"},"listText": "Playlist 23" }]} ]}}}';
               viewPropSecondary='{"navBarProperties": {"title":"Secondary", "topEdgeEffectStyle": "soft"}, "barButtonRight": {"type": "image", "menuType": "menu", "identifier": ".0", "image": {"type": "symbol","name": "dice"},"menuTitle": "Menu", "menuElements": [{"title":"none","identifier": "1","menuImage": {"type": "symbol","name": "dice","symbolConfig":[{"type":"scale","value":"large"}]}},{"title":"bottom","identifier": "2","menuImage": {"type": "symbol","name": "dice","symbolConfig":[{"type":"weight","value":"bold"}]}},{"title":"top","identifier": "3","menuImage": {"type": "symbol","name": "dice","symbolConfig":[{"type":"scale","value":"large"},{"type":"weight","value":"bold"}]}},{"title":"centered","identifier": "4","menuImage": {"type": "symbol","name": "dice"}} ,{"title":"Exit","identifier": "5","menuImage": {"type": "symbol","name": "flame.fill"}, "attributes": ["destructive"]} ]}}';
               viewPropCompact = '{  "compactURL":"compactList.html", "contentInsetAdjustmentBehavior":"always", "tabBar": {"tabBarAppearance": {"background": "transparent"} },  "tabBarItems":[{"title":"Listen Now", "tag": 0, "hideNavBar": false,"navBarProperties": {"title":"Listen Now", "topEdgeEffectStyle": "soft","prefersLargeTitles": true},"image": {"type": "symbol","name": "play.circle"}},{"title":"Radio", "tag": 1, "hideNavBar": false,"navBarProperties": {"title":"Radio", "topEdgeEffectStyle": "soft"},"image": {"type": "symbol","name": "dot.radiowaves.left.and.right"}},{"title":"Library", "tag": 2,"hideNavBar": false,"navBarProperties": {"title":"Recently Added","prefersLargeTitles": true}, "image": {"type": "symbol","name": "rectangle.stack"}}], "preventHorizScroll":true, "horizScrollBarInvisible":true,   "backgroundColor":[' + redBackground+','+ greenBackground+ ',' + blueBackground+ ',' + '1]}';
               break;
           case "large-title": //compact tabView, large titles
               viewPropJSON = '{"fullscreen":true,"primaryURL":"compactPrimaryInsetNever.html","secondaryURL":"compactSecondaryInsetNever.html", "style":"doubleColumn", "preferredSplitBehavior":"automatic","preferredDisplayMode":"oneOverSecondary","usesCompact":true, "backgroundColor":[' + redBackground+','+ greenBackground+ ',' + blueBackground+ ',' + '1]}';
 
               viewPropCompact = '{"compactURL":"compactInsetNever.html", "tabBar": {"tabBarAppearance": {"background": "transparent"} },  "tabBarItems":[{"title":"title1", "tag": 0, "hideNavBar": false,"navBarProperties": {"title":"Item1", "topEdgeEffectStyle": "soft","prefersLargeTitles": true}, "image": {"type": "symbol","name": "1.circle"}},{"title":"title2", "tag": 1, "hideNavBar": false,"navBarProperties": {"title":"Item2", "topEdgeEffectStyle": "soft","prefersLargeTitles": true},"image": {"type": "symbol","name": "2.circle"}},{"title":"title3", "tag": 2,"hideNavBar": false,"navBarProperties": {"title":"Item3", "topEdgeEffectStyle": "soft","prefersLargeTitles": true}, "image": {"type": "symbol","name": "3.circle"}}], "backgroundColor":[' + redBackground+','+ greenBackground+ ',' + blueBackground+ ',' + '1]}';
               viewPropPrimary = '{ "navBarProperties": {"title":"Primary", "topEdgeEffectStyle": "soft", "prefersLargeTitles": true}}';
               viewPropSecondary = '{ "navBarProperties": {"title":"Secondary", "topEdgeEffectStyle": "soft",  "barMinimization":"never"},"preventHorizScroll":true,"horizScrollBarInvisible":true} ';
               viewPropSup = null;
               break;
           case "large-inset-always": //compact tabView, large titles inset always 
               viewPropJSON = '{"fullscreen":true, "primaryURL":"compactPrimaryInsetAlways.html", "secondaryURL":"compactSecondaryInsetAlways.html","style":"doubleColumn", "preferredSplitBehavior":"automatic","preferredDisplayMode":"oneOverSecondary","usesCompact":true, "backgroundColor":[' + redBackground+','+ greenBackground+ ',' + blueBackground+ ',' + '1]}';
              
               viewPropCompact = '{"compactURL":"compactInsetAlways.html", "contentInsetAdjustmentBehavior":"always", "tabBar": {"tabBarAppearance": {"background": "transparent"} },   "tabBarItems":[{"title":"title1", "tag": 0, "hideNavBar": false,"navBarProperties": {"title":"Item1","prefersLargeTitles": true}, "image": {"type": "symbol","name": "1.circle"}},{"title":"title2", "tag": 1, "hideNavBar": false,"navBarProperties": {"title":"Item2","prefersLargeTitles": true},"image": {"type": "symbol","name": "2.circle"}},{"title":"title3", "tag": 2,"hideNavBar": false,"navBarProperties": {"title":"Item3","prefersLargeTitles": true}, "image": {"type": "symbol","name": "3.circle"}}], "backgroundColor":[' + redBackground+','+ greenBackground+ ',' + blueBackground+ ',' + '1]}';
               //  Demo of tabBar System Items
               //  viewPropCompact = '{"tabBarItems":[{"title":"title1", "tag": 0, "systemItem": "bookmarks"},{"title":"title2", "tag": 1, "systemItem": "contacts"},{"title":"title3", "tag": 2, "systemItem": "downloads"}],"backgroundColor":[' + redBackground+','+ greenBackground+ ',' + blueBackground+ ',' + '1]}';
               viewPropPrimary = '{"contentInsetAdjustmentBehavior":"always", "navBarProperties": {"title":"Primary","prefersLargeTitles": true}}';
               viewPropSecondary = '{"navBarProperties": {"title":"Secondary", "barMinimization":"never"},"contentInsetAdjustmentBehavior":"always", "preventHorizScroll":true,"horizScrollBarInvisible":true} ';
               viewPropSup = null;
               break;

           case "hide-navbar":
               viewPropJSON = '{"fullscreen":true,"primaryURL":"compactPrimaryInsetNever.html","secondaryURL":"compactSecondaryNoBar.html","style":"doubleColumn", "preferredSplitBehavior":"automatic","preferredDisplayMode":"oneOverSecondary","usesCompact":true, "backgroundColor":[' + redBackground+','+ greenBackground+ ',' + blueBackground+ ',' + '1]}';
              
               viewPropCompact = '{"compactURL":"compactInsetNeverNoBar.html", "preventHorizScroll":true,"horizScrollBarInvisible":true, "tabBar": {"tabBarAppearance": {"background": "transparent"} },  "tabBarItems":[{"title":"title1", "tag": 0, "hideNavBar": true, "image": {"type": "symbol","name": "1.circle"}},{"title":"title2", "tag": 1, "hideNavBar": true,"image": {"type": "symbol","name": "2.circle"}},{"title":"title3", "tag": 2,"hideNavBar": true,"image": {"type": "symbol","name": "3.circle"}}], "backgroundColor":[' + redBackground+','+ greenBackground+ ',' + blueBackground+ ',' + '1]}';
               viewPropPrimary = '{"hideNavigationBar":true,}';
               viewPropSecondary = '{"preventHorizScroll":true,"horizScrollBarInvisible":true, "hideNavigationBar":true}';
               viewPropSup = null;
               break;
           case "small-title": //compact tabView, small titles
               viewPropJSON = '{"fullscreen":true,"primaryURL":"compactPrimaryInsetAlways.html","secondaryURL":"compactSecondaryInsetAlways.html", "style":"doubleColumn", "preferredSplitBehavior":"tile","preferredDisplayMode":"oneBesideSecondary","usesCompact":true, "backgroundColor":[' + redBackground+','+ greenBackground+ ',' + blueBackground+ ',' + '1]}';
              
               viewPropCompact = '{"compactURL":"compactInsetAlwaysSmall.html", "contentInsetAdjustmentBehavior":"always", "preventHorizScroll":true,"horizScrollBarInvisible":true, "tabBar": {"tabBarAppearance": {"background": "transparent"} },  "tabBarItems":[{"title":"title1", "tag": 0, "hideNavBar": false,"navBarProperties": {"title":"Item1"}, "image": {"type": "symbol","name": "1.circle"}},{"title":"title2", "tag": 1, "hideNavBar": false,"navBarProperties": {"title":"Item2"},"image": {"type": "symbol","name": "2.circle"}},{"title":"title3", "tag": 2,"hideNavBar": false,"navBarProperties": {"title":"Item3"}, "image": {"type": "symbol","name": "3.circle"}}], "backgroundColor":[' + redBackground+','+ greenBackground+ ',' + blueBackground+ ',' + '1]}';
               viewPropPrimary = '{"contentInsetAdjustmentBehavior":"always","navBarProperties": {"title":"Primary"}}';
               viewPropSecondary = '{"navBarProperties": {"title":"Secondary", "barMinimization":"never"},"contentInsetAdjustmentBehavior":"always","preventHorizScroll":true,"horizScrollBarInvisible":true  } ';
               viewPropSup = null;
               break;
         case "clearbkg":
               viewPropJSON = '{"fullscreen":true,"primaryURL":"compactPrimaryTransparent.html","secondaryURL":"compactSecondaryTransparent.html", "style":"doubleColumn", "preferredSplitBehavior":"automatic","preferredDisplayMode":"oneOverSecondary","usesCompact":true, "backgroundColor":[' + redBackground+','+ greenBackground+ ',' + blueBackground+ ',' + '1]}';
               viewPropCompact = '{"compactURL":"compactInsetNever.html", "tabBar": {"tabBarAppearance": {"background": "transparent"} },  "tabBarItems":[{"title":"title1", "tag": 0, "hideNavBar": false,"navBarProperties": {"title":"Item1", "topEdgeEffectStyle": "soft","prefersLargeTitles": true}, "image": {"type": "symbol","name": "1.circle"}},{"title":"title2", "tag": 1, "hideNavBar": false,"navBarProperties": {"title":"Item2", "topEdgeEffectStyle": "soft","prefersLargeTitles": true},"image": {"type": "symbol","name": "2.circle"}},{"title":"title3", "tag": 2,"hideNavBar": false,"navBarProperties": {"title":"Item3", "topEdgeEffectStyle": "soft","prefersLargeTitles": true}, "image": {"type": "symbol","name": "3.circle"}}], "backgroundColor":[' + redBackground+','+ greenBackground+ ',' + blueBackground+ ',' + '1]}';
               viewPropPrimary = '{"opaque": false, "navBarProperties": {"title":"Primary", "topEdgeEffectStyle": "soft","prefersLargeTitles": true}, "backgroundColor":[' + clearRed+','+ clearGreen+ ',' + clearBlue+ ',' + '1]}';
               viewPropSecondary = '{"preventHorizScroll":true,"horizScrollBarInvisible":true ,"navBarProperties": {"title":"Secondary", "topEdgeEffectStyle": "soft","barMinimization":"never"},"backgroundColor":[' + redBackground+','+ greenBackground+ ',' + blueBackground+ ',' + '1]} ';
               viewPropSup = null;
               break;
         case "exit":
               return;
         case "show-JSON": //display JSON, double column
               viewPropJSON = '{"fullscreen":true, "viewConfig": {"primary": "collectionList" }, "secondaryURL":"showJSON.html", "style":"doubleColumn", "preferredSplitBehavior":"automatic", "usesCompact":false,"topColumnForCollapsingToProposedTopColumn":"primary", "preferredDisplayMode":"oneBesideSecondary", "primaryEdge":"leading","backgroundColor":[' + redBackground+','+ greenBackground+ ',' + blueBackground+ ',' + '1]}';
               viewPropPrimary ='{ "navBarProperties": {"title":"Demo","prefersLargeTitles":true}, "views": {"primaryCollection": { "config": {"initialSection": 1, "initialRow": 1, "messageTargets": ["compact", "secondary"]}, "sections":[{"listItems":[]},{"header": "Two Columns", "listItems":[{"listImage": {"type": "symbol","name": "doc"},"listText": "Split View" },{"listImage": {"type": "symbol","name": "doc"},"listText": "Primary" },{"listImage": {"type": "symbol","name": "doc"},"listText": "Secondary" }]},{"header": "Three Columns", "listItems":[{"listImage": {"type": "symbol","name": "doc"},"listText": "Split View" },{"listImage": {"type": "symbol","name": "doc"},"listText": "Primary" },{"listImage": {"type": "symbol","name": "doc"},"listText": "Secondary"},{"listImage": {"type": "symbol","name": "doc"},"listText": "supplementary" }]},{"header": "Native List", "listItems":[{"listImage": {"type": "symbol","name": "doc"},"listText": "Split View" },{"listImage": {"type": "symbol","name": "doc"},"listText": "Primary" },{"listImage": {"type": "symbol","name": "doc"},"listText": "Secondary" },{"listImage": {"type": "symbol","name": "doc"},"listText": "Compact" }]},{"header": "Compact Large Title", "listItems":[{"listImage": {"type": "symbol","name": "doc"},"listText": "Split View" },{"listImage": {"type": "symbol","name": "doc"},"listText": "Primary" },{"listImage": {"type": "symbol","name": "doc"},"listText": "Secondary" },{"listImage": {"type": "symbol","name": "doc"},"listText": "Compact" }]},{"header": "Large Inset Always", "listItems":[{"listImage": {"type": "symbol","name": "doc"},"listText": "Split View" },{"listImage": {"type": "symbol","name": "doc"},"listText": "Primary" },{"listImage": {"type": "symbol","name": "doc"},"listText": "Secondary" },{"listImage": {"type": "symbol","name": "doc"},"listText": "Compact" }]},{"header": "Compact Hide NavBar", "listItems":[{"listImage": {"type": "symbol","name": "doc"},"listText": "Split View" },{"listImage": {"type": "symbol","name": "doc"},"listText": "Primary" },{"listImage": {"type": "symbol","name": "doc"},"listText": "Secondary" },{"listImage": {"type": "symbol","name": "doc"},"listText": "Compact" }]},{"header": "Compact Small Title", "listItems":[{"listImage": {"type": "symbol","name": "doc"},"listText": "Split View" },{"listImage": {"type": "symbol","name": "doc"},"listText": "Primary" },{"listImage": {"type": "symbol","name": "doc"},"listText": "Secondary" },{"listImage": {"type": "symbol","name": "doc"},"listText": "Compact" }]},{"header": "Compact Transparent", "listItems":[{"listImage": {"type": "symbol","name": "doc"},"listText": "Split View" },{"listImage": {"type": "symbol","name": "doc"},"listText": "Primary" },{"listImage": {"type": "symbol","name": "doc"},"listText": "Secondary" },{"listImage": {"type": "symbol","name": "doc"},"listText": "Compact" }]}  ]}}}';
               viewPropSecondary='{"navBarProperties": {"title":"JSON","topEdgeEffectStyle": "soft"}, "barButtonRight": {"type": "image", "menuType": "menu", "identifier": ".0", "image": {"type": "symbol","name": "ellipsis.circle","symbolConfig":[{"type":"scale","value":"large"}]}, "menuElements": [{"title":"Expand All","identifier": "1","menuImage": {"type": "symbol","name": "arrow.up","symbolConfig":[{"type":"weight","value":"bold"}]}},{"title":"Collapse All","identifier": "2","menuImage": {"type": "symbol","name": "arrow.down","symbolConfig":[{"type":"weight","value":"bold"}]}},{"title":"Exit","identifier": "5","menuImage": {"type": "symbol","name": "flame.fill"}, "attributes": ["destructive"]} ]}}';
               viewPropCompact = null;
               break;

       }
  splitview.showView(viewPropJSON,viewPropPrimary,viewPropSecondary,viewPropSup,viewPropCompact,null,null);
   }
}
