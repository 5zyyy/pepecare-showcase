"use server";

import { getDatabase } from "@/lib/utils/mongoDB";

/**
 * Add an entry to the wall_of_shame collection in the pepecare database
 * @param name - The name of the person
 * @param content - The content/message to add
 * @returns The inserted document ID or null if failed
 */
export async function addToWallOfShame(
  name: string,
  content: string
): Promise<{ success: boolean; id?: string; error?: string }> {
  if (!name || !content) {
    return {
      success: false,
      error: "Name and content are required",
    };
  }

  try {
    const db = await getDatabase();
    const collection = db.collection("wall_of_shame");
    const trimmed_name = name.trim()
    const trimmed_content = content.trim()

    const result = await collection.insertOne({
      name: trimmed_name,
      content: trimmed_content,
      createdAt: new Date(),
    });

    console.log(result.insertedId.toString(), "| Name:", trimmed_name, "| Content:", trimmed_content)
    return {
      success: true,
      id: result.insertedId.toString(),
    };
  } catch (error) {
    console.error("Error adding to wall of shame:", error);
    return {
      success: false,
      error: "Unknown error occurred"
    };
  }
}

/**
 * Get entries from the wall_of_shame collection with pagination
 * @param skip - Number of documents to skip (for pagination)
 * @param limit - Maximum number of documents to return
 * @returns Array of entries sorted by creation date (newest first)
 */
export async function getWallOfShame(
  skip: number = 0,
  limit: number = 5
): Promise<{
  success: boolean;
  data?: Array<{
    _id: string;
    name: string;
    content: string;
    createdAt: Date;
  }>;
  hasMore?: boolean;
  totalCount?: number;
  error?: string;
}> {
  try {
    const db = await getDatabase();
    const collection = db.collection("wall_of_shame");

    // Get total count to determine if there are more entries
    const totalCount = await collection.countDocuments();
    
    const entries = await collection
      .find({})
      .sort({ createdAt: -1 }) // Newest first
      .skip(skip)
      .limit(limit)
      .toArray();

    return {
      success: true,
      data: entries.map((entry) => ({
        _id: entry._id.toString(),
        name: entry.name,
        content: entry.content,
        createdAt: entry.createdAt,
      })),
      hasMore: skip + entries.length < totalCount,
      totalCount,
    };
  } catch (error) {
    console.error("Error fetching wall of shame:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error occurred",
    };
  }
}

/**
 * Get new entries from the wall_of_shame collection that are newer than a given date
 * @param sinceDate - Only return entries created after this date
 * @returns Array of new entries sorted by creation date (newest first)
 */
export async function getNewWallOfShameEntries(
  sinceDate: Date
): Promise<{
  success: boolean;
  data?: Array<{
    _id: string;
    name: string;
    content: string;
    createdAt: Date;
  }>;
  error?: string;
}> {
  try {
    const db = await getDatabase();
    const collection = db.collection("wall_of_shame");

    const entries = await collection
      .find({
        createdAt: { $gt: sinceDate }
      })
      .sort({ createdAt: -1 }) // Newest first
      .toArray();

    return {
      success: true,
      data: entries.map((entry) => ({
        _id: entry._id.toString(),
        name: entry.name,
        content: entry.content,
        createdAt: entry.createdAt,
      })),
    };
  } catch (error) {
    console.error("Error fetching new wall of shame entries:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error occurred",
    };
  }
}