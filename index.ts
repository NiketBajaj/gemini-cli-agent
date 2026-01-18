import { GoogleGenerativeAI } from "@google/generative-ai";
import { exec } from "child_process";
import * as readline from "readline";
import dotenv from "dotenv";
import util from "util";
import chalk from "chalk";

// Load environment variables
dotenv.config();

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  console.error(chalk.red("Error: GEMINI_API_KEY is missing."));
  console.error("Please create a .env file and add your API key.");
  console.error("Example: GEMINI_API_KEY=AIza...");
  process.exit(1);
}

const execPromise = util.promisify(exec);

// Initialize Gemini
const genAI = new GoogleGenerativeAI(apiKey);

// Define the Model and Tools
const model = genAI.getGenerativeModel({
  model: "gemini-flash-latest",
  tools: [
    {
      functionDeclarations: [
        {
          name: "run_shell_command",
          description: "Executes a shell command on the user's terminal. Use this to list files, read files, or run programs.",
          parameters: {
            type: "OBJECT",
            properties: {
              command: { type: "STRING", description: "The exact shell command to execute" },
            },
            required: ["command"],
          },
        },
      ],
    },
  ],
});

// Setup Chat Interface
const chat = model.startChat();
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

console.log(chalk.bold.blue("🤖 Gemini CLI Agent initialized!"));
console.log(chalk.gray("Type 'exit' to quit.\n"));

// Prevent crashes
process.on('uncaughtException', (err) => {
  console.error(chalk.red("\nCRASH PREVENTED:"), err.message);
  askAgent(); // Recover
});

const askAgent = () => {
  rl.question(chalk.green("You: "), async (userInput) => {
    if (userInput.toLowerCase() === "exit") {
      console.log("Goodbye! 👋");
      process.exit(0);
    }

    // REMOVED ORA SPINNER
    process.stdout.write(chalk.gray("Thinking... \r")); 

    try {
      // 1. Send user input to Gemini
      let result = await chat.sendMessage(userInput);
      let call = result.response.functionCalls()?.[0];

      // 2. Loop to handle tool calls
      while (call) {
        const command = call.args.command as string;
        console.log(chalk.yellow(`\n⚡ Executing: ${command}`));

        // 3. Execute the Command
        let toolOutput = "";
        try {
          const { stdout, stderr } = await execPromise(command);
          toolOutput = stdout || stderr;
          if (!toolOutput) toolOutput = "(Command executed successfully with no output)";
        } catch (e: any) {
          toolOutput = `Error: ${e.message}`;
        }

        console.log(chalk.dim(toolOutput.trim().slice(0, 300) + (toolOutput.length > 300 ? "..." : "")));
        
        process.stdout.write(chalk.gray("Analyzing results... \r"));

        // 4. Send Tool Output back to Gemini
        result = await chat.sendMessage([
          {
            functionResponse: {
              name: "run_shell_command",
              response: { output: toolOutput },
            },
          },
        ]);
        
        // Check if it wants to run MORE tools or finish
        call = result.response.functionCalls()?.[0];
      }

      console.log(chalk.blue("Gemini: ") + result.response.text() + "\n");

    } catch (error: any) {
      console.error(chalk.red("Error:"), error.message);
    } finally {
      // ALWAYS loop back
      askAgent();
    }
  });
};

askAgent();
