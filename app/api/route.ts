"use server";

import { mastra } from "../../mastra";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { userMessage } = await req.json();
    
    // Get the superAgent from mastra (you can change this to any other agent)
    const agent = mastra.getAgent("superAgent");
    
    // Generate response using the mastra agent
    const result = await agent.generate(userMessage);
    
    return NextResponse.json({ response: result.text });
  } catch (error) {
    console.error("Error processing request:", error);
    return NextResponse.json({ error: "Failed to process message" }, { status: 500 });
  }
}
