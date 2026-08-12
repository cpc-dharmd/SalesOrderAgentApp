import Controller from "sap/ui/core/mvc/Controller";
import Input from "sap/m/Input";
import TextArea from "sap/m/TextArea";
import MessageBox from "sap/m/MessageBox";

/**
 * @namespace com.cpchem.salesorderagent.salesorderagentui.controller
 */
export default class App extends Controller {

    public onInit(): void {

    }

    public async onSend(): Promise<void> {

        const oInput =
            this.byId("questionInput") as Input;

        const oResponse =
            this.byId("responseArea") as TextArea;

        const sQuestion =
            oInput.getValue();

        try {

            const response = await fetch(
                "/odata/v4/sales-order-agent/askQuestion",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        question: sQuestion
                    })
                }
            );
            const data = await response.json();
            const responseText = Object.entries(data.salesOrder)
                .map(([key, value]) => `${key}: ${value}`)
                .join("\n");
            oResponse.setValue(responseText);

        } catch (error) {

            MessageBox.error("Backend call failed");

            console.error(error);
        }
    }
}