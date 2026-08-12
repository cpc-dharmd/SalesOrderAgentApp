type ChatResponse {
    intent      : String;
    response    : String;
    salesOrder  : String;
    status      : String;
}

service SalesOrderAgent {

    action askQuestion(
        question : String
    ) returns ChatResponse;

}