cordova.define('cordova/plugin_list', function(require, exports, module) {
  module.exports = [
    {
      "id": "cordova-plugin-splitview.splitview",
      "file": "plugins/cordova-plugin-splitview/www/SplitView.js",
      "pluginId": "cordova-plugin-splitview",
      "clobbers": [
        "splitview"
      ]
    }
  ];
  module.exports.metadata = {
    "cordova-plugin-splitview": "2.4.6"
  };
});