import { db } from "../config/db.js";
import { shortLinks } from "../drizzle/schema.js";

export const getAllLinks = async () => {
  const result = await db.select().from(shortLinks);
  return result;
};

export const saveLinks = async (links) => {
  const result = await db.insert(shortLinks).values(links);
  return result;
};
