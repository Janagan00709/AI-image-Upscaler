import Replicate from "replicate";

const replicate = new Replicate({
  auth: process.env.REPLICATE_API_TOKEN,
});

export async function upscaleImage(buffer, scale) {
  const base64 = buffer.toString("base64");

  const output = await replicate.run(
  "xinntao/realesrgan:1b976a4d456ed9e4d1a846597b7614e79eadad3032e9124fa63859db0fd59b56",
  {
    input: {
      image: `data:image/png;base64,${base64}`,
      scale: parseInt(scale),
    }
  }
);


  return output;
}
