# POC

This project contains source code and supporting files for a serverless application that you can deploy with the SAM CLI. It includes the following files and folders.

- lambda-POC - Code for the application's Lambda function.
- events - Invocation events that you can use to invoke the function.
- lambda-POC/tests - Unit tests for the application code. 
- template.yaml - A template that defines the application's AWS resources.

The application uses several AWS resources, including Lambda functions and an API Gateway API. These resources are defined in the `template.yaml` file in this project. You can update the template to add AWS resources through the same deployment process that updates your application code.

If you prefer to use an integrated development environment (IDE) to build and test your application, you can use the AWS Toolkit.  
The AWS Toolkit is an open source plug-in for popular IDEs that uses the SAM CLI to build and deploy serverless applications on AWS. The AWS Toolkit also adds a simplified step-through debugging experience for Lambda function code. See the following links to get started.

* [CLion](https://docs.aws.amazon.com/toolkit-for-jetbrains/latest/userguide/welcome.html)
* [GoLand](https://docs.aws.amazon.com/toolkit-for-jetbrains/latest/userguide/welcome.html)
* [IntelliJ](https://docs.aws.amazon.com/toolkit-for-jetbrains/latest/userguide/welcome.html)
* [WebStorm](https://docs.aws.amazon.com/toolkit-for-jetbrains/latest/userguide/welcome.html)
* [Rider](https://docs.aws.amazon.com/toolkit-for-jetbrains/latest/userguide/welcome.html)
* [PhpStorm](https://docs.aws.amazon.com/toolkit-for-jetbrains/latest/userguide/welcome.html)
* [PyCharm](https://docs.aws.amazon.com/toolkit-for-jetbrains/latest/userguide/welcome.html)
* [RubyMine](https://docs.aws.amazon.com/toolkit-for-jetbrains/latest/userguide/welcome.html)
* [DataGrip](https://docs.aws.amazon.com/toolkit-for-jetbrains/latest/userguide/welcome.html)
* [VS Code](https://docs.aws.amazon.com/toolkit-for-vscode/latest/userguide/welcome.html)
* [Visual Studio](https://docs.aws.amazon.com/toolkit-for-visual-studio/latest/user-guide/welcome.html)

## Deploy the sample application

The Serverless Application Model Command Line Interface (SAM CLI) is an extension of the AWS CLI that adds functionality for building and testing Lambda applications. It uses Docker to run your functions in an Amazon Linux environment that matches Lambda. It can also emulate your application's build environment and API.

To use the SAM CLI, you need the following tools.

* SAM CLI - [Install the SAM CLI](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/serverless-sam-cli-install.html)
* Node.js - [Install Node.js 20](https://nodejs.org/en/), including the NPM package management tool.
* Docker - [Install Docker community edition](https://hub.docker.com/search/?type=edition&offering=community)


To build and deploy your application for the first time, run the following in your shell:

```bash
sam build
sam deploy --guided
```

The first command will build the source of your application. The second command will package and deploy your application to AWS, with a series of prompts:

* **Stack Name**: The name of the stack to deploy to CloudFormation. This should be unique to your account and region, and a good starting point would be something matching your project name.
* **AWS Region**: The AWS region you want to deploy your app to.
* **Confirm changes before deploy**: If set to yes, any change sets will be shown to you before execution for manual review. If set to no, the AWS SAM CLI will automatically deploy application changes.
* **Allow SAM CLI IAM role creation**: Many AWS SAM templates, including this example, create AWS IAM roles required for the AWS Lambda function(s) included to access AWS services. By default, these are scoped down to minimum required permissions. To deploy an AWS CloudFormation stack which creates or modifies IAM roles, the `CAPABILITY_IAM` value for `capabilities` must be provided. If permission isn't provided through this prompt, to deploy this example you must explicitly pass `--capabilities CAPABILITY_IAM` to the `sam deploy` command.
* **Save arguments to samconfig.toml**: If set to yes, your choices will be saved to a configuration file inside the project, so that in the future you can just re-run `sam deploy` without parameters to deploy changes to your application.

You can find your API Gateway Endpoint URL in the output values displayed after deployment.

## Use the SAM CLI to build and test locally


Build your application with the `sam build` command.

```bash
POC$ sam build
```


The SAM CLI installs dependencies defined in `lambda-POC/package.json`, creates a deployment package, and saves it in the `.aws-sam/build` folder.

### Run the API locally with fake AWS credentials


To run the API locally and simulate AWS credentials, use the following command:

```bash
AWS_ACCESS_KEY_ID=fake AWS_SECRET_ACCESS_KEY=fake sam local start-api
```


This will start the local API on port 3000. You can then test your endpoints using curl or a browser:

```bash
curl http://localhost:3000/
```

## API Endpoints and Routing

The Lambda function uses a router to map HTTP methods and paths to specific controller functions. Below are the available endpoints and their corresponding handlers:

| Method | Endpoint                | Controller         |
|--------|-------------------------|--------------------|
| GET    | /ccip/user              | getUser            |
| GET    | /ccip/balance           | getBalance         |
| POST   | /ccip/send              | postSend           |
| POST   | /ccip/verify            | postVerify         |
| PUT    | /ccip/update            | putUpdate          |

For example, a GET request to `/ccip/user` will invoke the `getUser` function in `lambda-POC/controllers/getUser.mjs`:

```bash
curl http://localhost:3000/ccip/user
```

Similarly, a POST request to `/ccip/send` will invoke the `postSend` function:

```bash
curl -X POST http://localhost:3000/ccip/send
```

The router logic in `lambda-POC/router.mjs` matches the HTTP method and path to the correct controller. If a route is not found, a 404 error is returned.



You can also test your Lambda function directly with a sample event:

```bash
sam local invoke CcipRouterFunction --event events/event.json
```



To emulate your application's API locally:

```bash
sam local start-api
```



The SAM CLI reads the application template to determine the API's routes and the functions that they invoke. The router in your Lambda function then dispatches requests to the correct controller based on the HTTP method and path.


## Additional Resources

- [AWS SAM developer guide](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/what-is-sam.html)
- [Mocha test framework](https://mochajs.org/)
