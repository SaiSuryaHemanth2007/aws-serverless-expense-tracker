const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");
const {
  DynamoDBDocumentClient,
  PutCommand,
  QueryCommand,
  DeleteCommand
} = require("@aws-sdk/lib-dynamodb");

const { success, error } = require("../utils/response");
const crypto = require("crypto");

const client = new DynamoDBClient({});
const ddb = DynamoDBDocumentClient.from(client);

const TABLE_NAME = process.env.EXPENSES_TABLE;

// TEMP userId (will be replaced by Cognito later)
const TEMP_USER_ID = "test-user-123";

// POST /expenses
module.exports.createExpense = async (event) => {
  try {
    if (!event.body) {
      return error(400, "Request body is required");
    }

    const { amount, category, note } = JSON.parse(event.body);

    if (!amount || !category) {
      return error(400, "Amount and category are required");
    }

    const expense = {
      userId: TEMP_USER_ID,
      expenseId: crypto.randomUUID(),
      amount,
      category,
      note: note || "",
      createdAt: new Date().toISOString()
    };

    await ddb.send(
      new PutCommand({
        TableName: TABLE_NAME,
        Item: expense
      })
    );

    return success(201, {
      message: "Expense created",
      expense
    });
  } catch (err) {
    console.error(err);
    return error(500, "Internal server error");
  }
};

// GET /expenses
module.exports.getExpenses = async () => {
  try {
    const result = await ddb.send(
      new QueryCommand({
        TableName: TABLE_NAME,
        KeyConditionExpression: "userId = :uid",
        ExpressionAttributeValues: {
          ":uid": TEMP_USER_ID
        }
      })
    );

    return success(200, {
      expenses: result.Items || []
    });
  } catch (err) {
    console.error(err);
    return error(500, "Internal server error");
  }
};

// DELETE /expenses/{id}
module.exports.deleteExpense = async (event) => {
  try {
    const expenseId = event.pathParameters?.id;

    if (!expenseId) {
      return error(400, "Expense ID is required");
    }

    await ddb.send(
      new DeleteCommand({
        TableName: TABLE_NAME,
        Key: {
          userId: TEMP_USER_ID,
          expenseId
        }
      })
    );

    return success(200, {
      message: "Expense deleted",
      expenseId
    });
  } catch (err) {
    console.error(err);
    return error(500, "Internal server error");
  }
};
