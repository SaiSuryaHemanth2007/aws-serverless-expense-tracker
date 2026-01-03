🚀 AWS Serverless Expense Tracker (Backend)

A production-ready serverless REST API for tracking expenses, built using AWS Lambda, API Gateway, DynamoDB, and the Serverless Framework.

This project demonstrates real-world AWS backend design, IAM security, and scalable data modeling.

🧠 Architecture Overview

Client (curl / browser / frontend)
→ API Gateway (HTTP API)
→ AWS Lambda (Node.js 18)
→ DynamoDB (Pay-Per-Request)

🧩 Features

Create an expense

Fetch all expenses

Delete an expense

Serverless & auto-scaling

Secure IAM-based DynamoDB access

Clean modular code structure

🛠 Tech Stack

AWS Lambda

Amazon API Gateway (HTTP API)

Amazon DynamoDB

Node.js 18

Serverless Framework

AWS SDK v3

📂 Project Structure
aws-serverless-expense-tracker/
├── src/
│   ├── handlers/
│   │   └── expense.js        # Lambda handlers
│   └── utils/
│       └── response.js       # Common API responses
├── serverless.yml            # Infrastructure as Code
├── package.json
├── README.md
├── .gitignore

🗄 DynamoDB Schema
Attribute	Type	Role
userId	String	Partition Key
expenseId	String	Sort Key
amount	Number	Expense amount
category	String	Expense category
note	String	Description
createdAt	String	ISO timestamp

Billing Mode: PAY_PER_REQUEST

🔐 IAM Permissions

The Lambda function has least-privilege access:

dynamodb:PutItem

dynamodb:Query

dynamodb:DeleteItem

Restricted to ExpensesTable only.

📡 API Endpoints
➕ Create Expense
POST /expenses


Body

{
  "amount": 500,
  "category": "Food",
  "note": "Lunch"
}

📥 Get Expenses
GET /expenses

❌ Delete Expense
DELETE /expenses/{expenseId}

🧪 API Testing (curl)
curl -X POST https://<api-id>.execute-api.ap-south-1.amazonaws.com/expenses \
-H "Content-Type: application/json" \
-d "{\"amount\":500,\"category\":\"Food\",\"note\":\"Lunch\"}"

curl https://<api-id>.execute-api.ap-south-1.amazonaws.com/expenses

🚀 Deployment
npx serverless deploy

📈 Future Enhancements

Cognito Authentication (Multi-User)

Monthly summaries

Category analytics

Frontend (React / Next.js)

CI/CD pipeline

👨‍💻 Author

Sai Surya Hemanth Sanapathi
AWS | Serverless | Cloud Backend Engineering