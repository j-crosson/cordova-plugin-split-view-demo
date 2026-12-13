//
//  NavBarProperties.swift
//
//  Created by Jerry on 11/12/26.
//

@available(iOS 27.0, *)
private let navBarMinimizationBehavior: [String: UIBarMinimizationBehavior]  = [ "never": .never,
                                                                                "scrollDown": .onScrollDown,
                                                                                "scrollUp": .onScrollUp,
                                                                                 "automatic": .automatic]
@available(iOS 27.0, *)
private let edgeEffectStyle: [String: UIScrollEdgeEffect.Style]  = [ "soft": .soft,
                                                                    "hard": .hard,
                                                                    "automatic": .automatic]
//
// would like a less ugly way to handle version-specific code, but...
//
@available(iOS 27.0, *)
private var nBarMinimizationBehavior = UIBarMinimizationBehavior.automatic

struct NavBarProps {

    struct Appearance {
       var appearanceBackground = "none"
   }

    var topEdgeEffectHidden = false
    var prefersLargeTitles = false
    var appearance = Appearance()
    var title = ""
    var barTopEdgeEffectStyle = "automatic"
    var barMinimization = "automatic"

    @available(iOS 27.0, *)
    var barMinimizationBehavior: UIBarMinimizationBehavior {
        return navBarMinimizationBehavior[barMinimization] ?? .automatic
    }
    @available(iOS 27.0, *)
    var topEdgeEffectStyle: UIScrollEdgeEffect.Style {
        return edgeEffectStyle[barTopEdgeEffectStyle] ?? .automatic
    }

    mutating func setTabNavBarProperties( item: ViewProperties.TabBarItem) {

        if let deprecatedProperties = item.navBar {
            appearance.appearanceBackground =? deprecatedProperties.appearance?.background
            prefersLargeTitles =? deprecatedProperties.appearance?.prefersLargeTitles
            title =? deprecatedProperties.title
        }

        // both should not be present but if so, navBarProperties wins

        if let props = item.navBarProperties {
            setFromNavBarProperties(viewProps: props)
        }
    }

    mutating func setNavBarProperties(viewProps: ViewProperties) {
        prefersLargeTitles =? viewProps.navBarAppearance?.prefersLargeTitles // compatibility with deprecated item
        appearance.appearanceBackground =? viewProps.navBarAppearance?.background // compatibility with deprecated item

        // both should not be present but if so, navBarProperties wins

        if let props = viewProps.navBarProperties {
            setFromNavBarProperties(viewProps: props)
        }
    }

   private mutating func setFromNavBarProperties(viewProps: ViewProperties.NavBarProperties) {
       barTopEdgeEffectStyle =? viewProps.topEdgeEffectStyle
       barMinimization =? viewProps.barMinimization
       topEdgeEffectHidden =? viewProps.topEdgeEffectHidden
       prefersLargeTitles =? viewProps.prefersLargeTitles
       title =? viewProps.title
       appearance.appearanceBackground =? viewProps.appearance?.background
    }

    func setNavBarAppearance(_ navController: UINavigationController) {

        //
        // Apple advises letting the system determine the bar background post iOS18
        //

        if #available(iOS 14.0, *) {
            if #unavailable(iOS 26.0) {
                if appearance.appearanceBackground == "none" {
                    return
                }
                if appearance.appearanceBackground == "transparent" {
                    let barAppearance = UINavigationBarAppearance()
                    barAppearance.configureWithTransparentBackground()
                    navController.navigationBar.scrollEdgeAppearance = barAppearance
                    navController.navigationBar.standardAppearance = barAppearance
                }
                if appearance.appearanceBackground == "opaque" {
                    let barAppearance = UINavigationBarAppearance()
                    barAppearance.configureWithOpaqueBackground()
                    navController.navigationBar.scrollEdgeAppearance = barAppearance
                    navController.navigationBar.standardAppearance = barAppearance
                }
                if appearance.appearanceBackground == "default" {
                    let barAppearance = UINavigationBarAppearance()
                    barAppearance.configureWithDefaultBackground()
                    navController.navigationBar.scrollEdgeAppearance = barAppearance
                    navController.navigationBar.standardAppearance = barAppearance
                }
            }
        }
    }
}
