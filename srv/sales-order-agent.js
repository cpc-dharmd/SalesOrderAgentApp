import cds from "@sap/cds";
import LLMService from "./llm-service.js";
import IntentRouter from "./intent-router.js";

export default cds.service.impl(function () {

    this.on("askQuestion", async (req) => {

        const question = req.data.question;

        const intent =
            await LLMService.extractIntent(question);

        const result =
            await IntentRouter.process(intent);

        return result;
    });

});