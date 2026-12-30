import { z } from "zod";

const questionSchema = z.object({
  text: z.string().trim().min(1, "Sualın mətni boş ola bilməz"),
  options: z
    .array(z.string().trim().min(1, "Variant boş ola bilməz"))
    .length(4, "4 variant olmalıdır"),
  correctIndex: z.coerce
    .number()
    .int()
    .min(0, "Düzgün variantı seçin")
    .max(3, "Düzgün variantı seçin")
});

export const quizSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Quiz adı ən azı 3 simvol olmalıdır")
    .max(60, "Quiz adı çox uzundur"),
  questions: z
    .array(questionSchema)
    .min(1, "Ən azı 1 sual olmalıdır")
});
