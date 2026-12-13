//
// pre iOS 14 Split View.  Not for new code
//

document.addEventListener('deviceready', onDeviceReady, false);

function onDeviceReady() {
    navigator.splashscreen.hide();
    splitview.initSecondary();
    splitview.selected = doSelected;
}

function doSelected(item)
{
    let newtext = "Zero";
    switch(item)
    {
            case '0':
                newtext = "One";
                splitview.sendResults('Selected first item');
                break;
            case '1':
                newtext = "Two";
                splitview.sendResults('Selected second item');
                break;
            case '2':
                newtext = "Three";
                splitview.sendResults('Selected third item');
                break;
            case 'One':
                newtext = "One";
                splitview.sendResults('Selected first table item');
                break;
            case 'Two':
                newtext = "Two";
                splitview.sendResults('Selected second table item');
                break;
            case 'Three':
                newtext = "Three";
                splitview.sendResults('Selected third table item');
                break;
            case 'Four':
                newtext = "Four";
                setTimeout(splitview.sendResults('Selected fourth table item'), 0);
                break;
            case 'Five':
                newtext = "Five";
                setTimeout(splitview.sendResults('Selected fifth table item'), 0);
                break;
    }
    document.getElementById("centertext").textContent=newtext;
}
