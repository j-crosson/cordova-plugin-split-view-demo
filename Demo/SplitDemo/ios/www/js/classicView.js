//
// pre iOS 14 Split View.  Not for new code
//

        function doClassicViewWeb()
         {
                splitview.initSplitView();

                if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches)
                {
                    // is dark
                    splitview.setPrimaryBackgroundColor(30,30,30);
                    splitview.setSecondaryBackgroundColor(30,30,30);
                }
                else
                {
                    // not dark
                    splitview.setPrimaryBackgroundColor(228,228,228);
                    splitview.setSecondaryBackgroundColor(228,228,228);
                }
                splitview.preferredPrimaryColumnWidthFraction = 0.5;
                splitview.primaryTitle = "Primary";
                splitview.secondaryTitle = "Secondary";
                splitview.leftButtonTitle = "Cancel";
                splitview.rightButtonTitle = "Done";
                splitview.closed = splitViewClosed;
                splitview.displayModeButtonItem = false;
           
                // Classic split view tests
                //
                //test color set
                //splitview.setBarTintColor(255,0,0);
                //splitview.setTintColor(0,255,0);

                splitview.fullscreen = true;
            
                //test maximumPrimaryColumnWidth
                //splitview.maximumPrimaryColumnWidth = 100.0
            
                //test minimumPrimaryColumnWidth
                //splitview.minimumPrimaryColumnWidth = 100.0
                
                splitview.show(null,null,true,null,null);
        }


        function doClassicViewTable()
        {
            splitview.initSplitView();
            splitview.preferredPrimaryColumnWidthFraction = 0.5;
            splitview.displayModeButtonItem = false;
            splitview.primaryTitle = "Primary";
            splitview.secondaryTitle = "Secondary";
            splitview.rightButtonTitle = "Done";
            splitview.useTableView = true;
            splitview.fullscreen = true;
            splitview.closed = splitViewClosed;
            for(const item of tableItems)
            {
                splitview.addTableItem(item.itemText,item.itemImage);
            }
            if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches)
            {
                // is dark
                splitview.setSecondaryBackgroundColor(30,30,30);
            }
            else
            {
                // not dark
                splitview.setSecondaryBackgroundColor(228,228,228);
            }
            splitview.show(null,null,true,null,null);
        }
            
            const tableItems = [
              {
                itemText: "One",
                itemImage: "tv.png"
              },
              {
                itemText: "Two",
                itemImage: "tv.png"
              },
              {
                itemText: "Three",
                itemImage: "tv.png"
              },
              {
                itemText: "Four",
                itemImage: "tv.png"
              },
              {
                itemText: "Five",
                itemImage: "tv.png"
              }
            ];

            function splitViewClosed( results,status)
            {
                if(status == splitview.dismissType.left)
                    document.getElementById("result").textContent="Cancelled";
                else
                    document.getElementById("result").textContent=results;
            }
