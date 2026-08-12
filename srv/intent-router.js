const SalesOrderService =
    require("./sales-order-service");

class IntentRouter {

    static async process(intentData) {

        switch (intentData.intent) {

            case "GET_SALES_ORDER":

                return await
                    SalesOrderService.getSalesOrder(
                        intentData.salesOrder
                    );

            default:

                return {
                    success: false,
                    response:
                        "Unsupported intent"
                };
        }
    }

}

module.exports = IntentRouter;