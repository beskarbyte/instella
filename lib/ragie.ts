import { Ragie } from "ragie";

export const ragie = new Ragie({
  auth: process.env.RAGIE_BEARER_TOKEN,
});

export async function uploadToRagie(file: File) {
  const result = await ragie.documents.create({
    file: file,
  });
  
  console.log(result);
  return result;
}
