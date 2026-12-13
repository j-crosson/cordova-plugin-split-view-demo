//
//  ClassicChild.swift
//
//  Created by Jerry on 11/11/26.
//
import Foundation
//
// View Controllers for classic Split View
//
// Classic Split View should not be used in new code

//
// detail view controller for both table and webview masters
//

@objc class SpViewControllerDetail: SpViewControllerChild {

    var queuedItem = "" // last selected item before device ready
    var detailResults = ""
}

extension SpViewControllerDetail: ItemSelectionDelegate {
  func itemSelected(_ theitem: String) {
    let newitem = "'" + theitem + "'"
    if isReady {
        commandDelegate.evalJs( "splitview.onSelected(\(newitem));")
    } else {
     queuedItem = newitem
    }
  }
}

protocol ItemSelectionDelegate: AnyObject {
  func itemSelected(_ theitem: String)
}
