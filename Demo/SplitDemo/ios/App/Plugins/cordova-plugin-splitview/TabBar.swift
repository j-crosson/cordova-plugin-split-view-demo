//
//  TabBar.swift
//
//  Created by jerry on 4/2/21.
//

import Foundation
import UIKit
import WebKit

class UINavigationControllerTab: UINavigationController {
    deinit {
        tabBarItem = nil
    }
}

class SpViewControllerCompact: SpViewControllerChild {
    enum ScrollEdgeState {
        case unset, isEdge, notEdge
    }
    private var scrollEdge  = ScrollEdgeState.unset

    var topEdgeEffectHidden = false

    override  func setProperties (props: String) {
        guard let parentTabBar = tabBarController as? TabBarController2  else {
            return
        }
        if parentTabBar.compactProperties.decodeProperties(json: props) {
            if let contentInset = parentTabBar.compactProperties.viewProps.contentInsetAdjustmentBehavior {
                contentInsetAdjustmentBehavior =? insetAdjustmentBehavior[contentInset]
            }
            parentTabBar.setTabViewProperties()
        }
    }

    override  func initNavBar() {
        navigationItem.largeTitleDisplayMode = .always // navBar decides
    }

    override func setCDCViewProps () {
        let wkWebView = webViewEngine.engineWebView as? WKWebView
        if let scrollVw = wkWebView?.scrollView {
            scrollViewPrefs(scrollVw: scrollVw)
        }

         let viewbackgroundColor = childProperties.backgroundColor != nil ?  childProperties.backgroundColor :  initialBackgroundColor
         view.isOpaque = false

         if childProperties.viewProps.useLaunchScreenAsBackground != true && showInitialSplashScreen == true {
         launchView.backgroundColor = viewbackgroundColor
         view.addSubview(launchView)
         }
         view.backgroundColor = viewbackgroundColor

    }

    override func viewDidLoad() {
        super.viewDidLoad()
        let wkWebView = webViewEngine.engineWebView as? WKWebView
        if let scrollVw = wkWebView?.scrollView {
            scrollVw.contentInsetAdjustmentBehavior =  contentInsetAdjustmentBehavior
            if #available(iOS 27.0, *) {
                scrollVw.topEdgeEffect.style = childProperties.navBarProps.topEdgeEffectStyle
                scrollVw.topEdgeEffect.isHidden = topEdgeEffectHidden
            }
        }
    }
}

@available(iOS 14.0, *)
    let sysItem1: [String: UITabBarItem.SystemItem] = ["bookmarks": .bookmarks,
                                                      "contacts": .contacts,
                                                      "downloads": .downloads,
                                                      "favorites": .favorites,
                                                      "featured": .featured,
                                                      "history": .history,
                                                      "more": .more,
                                                      "mostRecent": .mostRecent,
                                                      "mostViewed": .mostViewed,
                                                      "recents": .recents,
                                                      "search": .search,
                                                      "topRated": .topRated]

class TabBarController2: UITabBarController, UITabBarControllerDelegate {
    var viewControllerCompact: SpViewControllerCompact
    var compactProperties = ViewProps()
    var shouldSelect = true

    // should be combined -- but controller array is needed, so...
    var tabViewControllers: [UINavigationControllerTab] = []
    var navBarTitles: [String] = []
    private var  currentIndex: Int = 0

    init(properties: String? ) {
        if let jsonAg = properties {
            if compactProperties.decodeProperties(json: jsonAg) {
            }
        }

        // properties will be handled differently in future versions.
        // These changes will be part of a major expansion of compact view
        viewControllerCompact = SpViewControllerCompact(backgroundColor: compactProperties.backgroundColor,
                                                        page: compactProperties.viewProps.compactURL ?? PluginDefaults.compactURL)
        // We are moving a single SpViewControllerCompact across tabs. So the
        // intrinsic SpViewControllerChild properties (childProperties)
        // with an exception or two are unused:
        // external tab-specific properties are applied.
        // One exception is creation time properties.
        viewControllerCompact.childProperties.viewProps.useLaunchScreenAsBackground = compactProperties.viewProps.useLaunchScreenAsBackground

        super.init(nibName: nil, bundle: nil)

        viewControllerCompact.setScrollProperties(horizBarInvisible: compactProperties.viewProps.horizScrollBarInvisible ?? false,
                                                  vertBarInvisible: compactProperties.viewProps.vertScrollBarInvisible ?? false,
                                                  noHorizScroll: compactProperties.viewProps.preventHorizScroll ?? false)
        if let contentInset =  compactProperties.viewProps.contentInsetAdjustmentBehavior {
            viewControllerCompact.contentInsetAdjustmentBehavior =? insetAdjustmentBehavior[contentInset]
        }
    }

    required init?(coder: NSCoder) {
       fatalError("init(coder:) has not been implemented")
    }

    func setTabViewProperties() {
        // didselect is not called if tab is selected programmatically
        if let newIndex = compactProperties.viewProps.selectedTabIndex {
            if newIndex > -1  &&  newIndex < tabViewControllers.count {
                selectedIndex = newIndex
                moveView( index: newIndex)
            }
        }
        if let tabBarBackground = compactProperties.viewProps.tabBar?.tabBarAppearance?.background {
            setTabBarAppearance(appearance: tabBarBackground)
        }
        shouldSelect =? compactProperties.viewProps.shouldSelectTab
    }

    func setTabBarAppearance( appearance: String) {
        if #available(iOS 15.0, *) {
            if #unavailable(iOS 26.0) {
            if appearance == "transparent" {
                let appearance = UITabBarAppearance()
                appearance.configureWithTransparentBackground()
                tabBar.scrollEdgeAppearance = appearance
                tabBar.standardAppearance = appearance
            }
            if appearance == "opaque" {
                let appearance = UITabBarAppearance()
                appearance.configureWithOpaqueBackground()
                tabBar.scrollEdgeAppearance = appearance
                tabBar.standardAppearance = appearance
            }
                if appearance == "default" {
                    let appearance = UITabBarAppearance()
                    appearance.configureWithDefaultBackground()
                    tabBar.standardAppearance = appearance
                    appearance.configureWithTransparentBackground()
                    tabBar.scrollEdgeAppearance = appearance
                }
            }
        }
    }

    func selectTab(index: Int) {
        // didselect is not called if tab is selected programmatically
        if index >= 0 && index != selectedIndex &&  index < tabViewControllers.count {
            selectedIndex = index
            moveView( index: index)
        }
    }

    // The approach used to move view controllers around might seem to be overcomplicated
    // (the approach that worked for years was simple) but after iOS17 the old approach
    // produced a display artifact (sometimes large titles would display as small for a second or so)
    // There were simple fixes of quesdtionable reliability but we finally settled on this one.
    // If there is a better way, we would like to hear about it...

    // Sets individual Tabbar item
    //
    // This is necessary to support the post-iOS 16 approach to moving view controllers
    //
    func setTabItem( viewController: UINavigationControllerTab, index: Int) {
        if #available(iOS 14.0, *) {
            if let barItems = compactProperties.viewProps.tabBarItems {
                viewController.isNavigationBarHidden = barItems[index].hideNavBar ?? true

                if barItems[index].systemItem != nil {
                    if let systItem = sysItem1[barItems[index].systemItem ?? ""] {
                        viewController.tabBarItem = UITabBarItem(tabBarSystemItem: systItem, tag: barItems[index].tag ?? 0)
                    }
                } else {
                    viewController.tabBarItem = UITabBarItem(title: barItems[index].title,
                                                     image: newImage(image: barItems[index].image),
                                                     tag: barItems[index].tag ?? 0)
                }
                viewController.navigationBar.prefersLargeTitles = compactProperties.tabNavBarProps[index].prefersLargeTitles

                if #available(iOS 27.0, *) {
                    viewControllerCompact.navigationItem.navigationBarMinimization.minimizationBehavior =  compactProperties.tabNavBarProps[index].barMinimizationBehavior

                    let wkWebView = viewControllerCompact.webViewEngine.engineWebView as? WKWebView
                    if let scrollVw = wkWebView?.scrollView {
                        scrollVw.topEdgeEffect.style = compactProperties.tabNavBarProps[index].topEdgeEffectStyle
                        scrollVw.topEdgeEffect.isHidden = compactProperties.tabNavBarProps[index].topEdgeEffectHidden

                    }

                }

                compactProperties.tabNavBarProps[index].setNavBarAppearance(viewController)
                navBarTitles.append( compactProperties.tabNavBarProps[index].title)
            }
        }
    }

    func moveView( index: Int) {
        let newV1: [UIViewController] = [ viewControllerCompact]

        tabViewControllers[currentIndex].setViewControllers([], animated: false) // current nav ctl to empty
        tabViewControllers[index] = UINavigationControllerTab() // create new nav controller
        setTabItem(viewController: tabViewControllers[index], index: index) // tab label etc. for new controller
        tabViewControllers[index].setViewControllers(newV1, animated: false) // set web view ctl as only ctl in nav ctl
        tabViewControllers[index].navigationBar.topItem?.title = navBarTitles[index] // set nav ctl title
        setViewControllers(tabViewControllers, animated: false) // set tab bar ctls
        currentIndex = index
    }

    func tabBarController(_ tabBarController: UITabBarController,
                          shouldSelect viewController: UIViewController) -> Bool {
        guard let index = viewControllers?.firstIndex(of: viewController) else {
            return false
        }

        if !shouldSelect {
            viewControllerCompact.eventHandle(ViewEvents.barItemSelected, data: String(viewController.tabBarItem.tag))
            return false
        }

        // A user can select a tab before "isReady".  Since there is such a small window for this
        // on a real device (is noticable on simulator), we just prevent selection until the webview is ready.
        // A more sophisticated approach would be letting "isReady" make a queued select.
        if viewControllerCompact.isReady == false {
            return false
        }

        if #available(iOS 16.0, *) {
            return true
        }

        // In previous versions of iOS
        // if we move the view while scrolling bad things happen:
        // the main one seems to be the failure of programmatic scrolling in the web view
        // so we stop scrolling and internally fire a select after a timeout.
        // Not thrilled with the timout, but it seems to work
        //
        // Can't reproduce the issue in newer versions of iOS, so this workaround only
        // applies to older versions.

        let wkWebView = viewControllerCompact.webViewEngine.engineWebView as? WKWebView
        if let sview = wkWebView?.scrollView {
            if sview.isDragging || sview.isDecelerating {
                // stop scroll
                sview.setContentOffset(sview.contentOffset, animated: false)
                DispatchQueue.main.asyncAfter(deadline: .now() + 0.25) {
                    self.selectTab(index: index)
                    let tag = viewController.tabBarItem.tag
                    let newitem = String(tag)
                    self.viewControllerCompact.eventHandle(ViewEvents.tabBarEvent, data: newitem)
                }
            return false
            }
        }
        return true
    }

    func tabBarController(_ tabBarController: UITabBarController, didSelect viewController: UIViewController) {
        if let vcc = viewController as? UINavigationControllerTab {
            moveView(index: selectedIndex)
            let tag = vcc.tabBarItem.tag
            let newitem = String(tag)
            viewControllerCompact.eventHandle(ViewEvents.tabBarEvent, data: newitem)
        }
    }

    override func viewDidLoad() {
        super.viewDidLoad()
        self.delegate = self
        setTabViewProperties()
        if #available(iOS 14.0, *) {
            let sysItem: [String: UITabBarItem.SystemItem] = ["bookmarks": .bookmarks,
                                                              "contacts": .contacts,
                                                              "downloads": .downloads,
                                                              "favorites": .favorites,
                                                              "featured": .featured,
                                                              "history": .history,
                                                              "more": .more,
                                                              "mostRecent": .mostRecent,
                                                              "mostViewed": .mostViewed,
                                                              "recents": .recents,
                                                              "search": .search,
                                                              "topRated": .topRated]

            if #available(iOS 15.0, *) {
                let appearance = UITabBarAppearance()
                let appearance1 = UITabBarAppearance()
                appearance.configureWithDefaultBackground()
                appearance1.configureWithTransparentBackground()
                tabBarController?.tabBar.standardAppearance = appearance
                tabBarController?.tabBar.scrollEdgeAppearance = appearance1
            }
            //
            // A future version will be able to use any tab initally,
            // not just tab "0"
            //

            if let barItems = compactProperties.viewProps.tabBarItems {
                compactProperties.tabNavBarProps = []
                tabViewControllers = barItems.map {
                    let viewController = UINavigationControllerTab()
                    viewController.isNavigationBarHidden = $0.hideNavBar ?? true

                    if $0.systemItem != nil {
                        if let systItem = sysItem[$0.systemItem ?? ""] {
                            viewController.tabBarItem = UITabBarItem(tabBarSystemItem: systItem, tag: $0.tag ?? 0)
                        }
                    } else {
                        viewController.tabBarItem = UITabBarItem(title: $0.title,
                                                                 image: newImage(image: $0.image),
                                                                 tag: $0.tag ?? 0)
                    }
                    var navProps = NavBarProps()
                    navProps.setTabNavBarProperties(item: $0)
                    compactProperties.tabNavBarProps.append(navProps)
                    viewController.navigationBar.prefersLargeTitles = navProps.prefersLargeTitles
                    navProps.setNavBarAppearance(viewController)
                    navBarTitles.append(navProps.title)
                    return viewController
                }
                if #available(iOS 27.0, *) {
                    // initial scrollview edge style.
                    if compactProperties.tabNavBarProps.count > 0 {

                        // childProperties is mostly unused in SpViewControllerCompact,
                        // so we're temporarily using it
                        // to hold the initial topEdgeEffectStyle since conditional
                        // stored properties are not allowed in SpViewControllerCompact (something like this:)
                        //
                        // @available(iOS 27.0, *)
                        // var topEdgeEffectStyle = UIScrollEdgeEffect.Style.automatic
                        //
                        // when 27 is minimum supported, we can use the above var
                        // instead in SpViewControllerCompact
                        // and
                        // viewControllerCompact.topEdgeEffectStyle =
                        //    compactProperties.tabNavBarProps[0].topEdgeEffectStyle
                        // here

                        viewControllerCompact.childProperties.navBarProps.barTopEdgeEffectStyle = compactProperties.tabNavBarProps[0].barTopEdgeEffectStyle

                        viewControllerCompact.topEdgeEffectHidden = compactProperties.tabNavBarProps[0].topEdgeEffectHidden
                        viewControllerCompact.navigationItem.navigationBarMinimization.minimizationBehavior =  compactProperties.tabNavBarProps[0].barMinimizationBehavior

                    }
                }
            }
        }

        let newV: [UIViewController] = [viewControllerCompact]
        if !tabViewControllers.isEmpty {
            let  cvc = tabViewControllers[0]
            cvc.setViewControllers(newV, animated: false)
            cvc.navigationBar.topItem?.title = navBarTitles[0]
        }
        setViewControllers(tabViewControllers, animated: false)
    }
}
