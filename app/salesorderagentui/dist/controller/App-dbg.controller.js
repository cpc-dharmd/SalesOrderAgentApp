sap.ui.define(["sap/ui/core/mvc/Controller", "sap/m/MessageBox"], function (Controller, MessageBox) {
  "use strict";

  /**
   * @namespace com.cpchem.salesorderagent.salesorderagentui.controller
   */
  const App = Controller.extend("com.cpchem.salesorderagent.salesorderagentui.controller.App", {
    onInit: function _onInit() {},
    onSend: async function _onSend() {
      const oInput = this.byId("questionInput");
      const oResponse = this.byId("responseArea");
      const sQuestion = oInput.getValue();
      try {
        const response = await fetch("/odata/v4/sales-order-agent/askQuestion", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            question: sQuestion
          })
        });
        const data = await response.json();
        const responseText = Object.entries(data.salesOrder).map(([key, value]) => `${key}: ${value}`).join("\n");
        oResponse.setValue(responseText);
      } catch (error) {
        MessageBox.error("Backend call failed");
        console.error(error);
      }
    }
  });
  return App;
});
//# sourceMappingURL=App-dbg.controller.js.map
