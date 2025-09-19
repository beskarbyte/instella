import { Ragie } from "ragie";

export const ragie = new Ragie({
  auth: process.env.RAGIE_BEARER_TOKEN || process.env.NEXT_PUBLIC_RAGIE_BEARER_TOKEN || "tnt_ETmsUlwloye_UKl9DFhZTQfI9VhFErnZkNg8tkgssYzXRFZoXiE8m15",
});

export async function uploadToRagie(file: File) {
  const result = await ragie.documents.create({
    file: file,
  });
  
  console.log(result);
  return result;
}
