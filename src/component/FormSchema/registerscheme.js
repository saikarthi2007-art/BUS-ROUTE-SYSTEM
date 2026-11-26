import z from "zod";
export const registerschema = z.object({
   name : z.string().min(3,"name must be mire than three "),
   number: z.coerce.number().exactOptional(10,"enter a valid phone number"),
   password:z.string().min(8,"entered password invalid"),
})