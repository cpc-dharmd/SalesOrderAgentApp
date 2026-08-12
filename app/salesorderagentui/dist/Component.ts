import BaseComponent from "sap/ui/core/UIComponent";
import { createDeviceModel } from "./model/models";

/**
 * @namespace com.cpchem.salesorderagent.salesorderagentui
 */
export default class Component extends BaseComponent {

	public static metadata = {
		manifest: "json",
        interfaces: [
            "sap.ui.core.IAsyncContentCreation"
        ]
	};

	public init() : void {
		// call the base component's init function
		super.init();

        // set the device model
        this.setModel(createDeviceModel(), "device");

        // enable routing
       // this.getRouter().initialize();
	}

    
}

sap.ui.define([
    "sap/ui/core/UIComponent",
    "com/devipriya/chat/model/models"
], (UIComponent, models) => {
    "use strict";
  return UIComponent.extend("com.devipriya.chat.chat.Component", {
    metadata: { manifest: "json" },
    init: function () {
      UIComponent.prototype.init.apply(this, arguments);
      this.setModel(models.createDeviceModel(), "device");
    }
  });
});