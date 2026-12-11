 import dotenv from "dotenv";
import { z } from "zod";
import process from "node:process";

// Load environment variables
dotenv.config();

const envSchema = z.object({
    PORT: z.coerce.number().default(5000),
    FRONTEND_URL: z.string().url()
});

// Validate environment variables
const result = envSchema.safeParse(process.env);

if (!result.success) {
    console.error("Invalid environment configuration:");
    console.error(result.error.format());
    process.exit(1);
}

// Export validated environment variables
export const env = result.data;