sap.ui.define(["sap/ui/core/UIComponent", "./model/models"], function (BaseComponent, ___model_models) {
  "use strict";

  const createDeviceModel = ___model_models["createDeviceModel"];
  /**
   * @namespace com.cpchem.salesorderagent.salesorderagentui
   */
  const Component = BaseComponent.extend("com.cpchem.salesorderagent.salesorderagentui.Component", {
    metadata: {
      manifest: "json",
      interfaces: ["sap.ui.core.IAsyncContentCreation"]
    },
    init: function _init() {
      // call the base component's init function
      BaseComponent.prototype.init.call(this);

      // set the device model
      this.setModel(createDeviceModel(), "device");

      // enable routing
      // this.getRouter().initialize();
    }
  });
  sap.ui.define(["sap/ui/core/UIComponent", "com/devipriya/chat/model/models"], (UIComponent, models) => {
    "use strict";

    return UIComponent.extend("com.devipriya.chat.chat.Component", {
      metadata: {
        manifest: "json"
      },
      init: function () {
        UIComponent.prototype.init.apply(this, arguments);
        this.setModel(models.createDeviceModel(), "device");
      }
    });
  });
  return Component;
});
//# sourceMappingURL=Component-dbg.js.map
