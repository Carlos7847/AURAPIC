import { z } from "zod";

/**
 * Authentication validation schemas using Zod
 * Provides type-safe validation with custom error messages in Spanish
 */

// ============================================================================
// BASE SCHEMAS
// ============================================================================

const emailSchema = z
  .string()
  .min(1, "El email es requerido")
  .email("Email inválido")
  .toLowerCase()
  .trim();

const passwordSchema = z
  .string()
  .min(8, "La contraseña debe tener al menos 8 caracteres")
  .regex(/[a-z]/, "Debe contener al menos una minúscula")
  .regex(/[A-Z]/, "Debe contener al menos una mayúscula")
  .regex(/[0-9]/, "Debe contener al menos un número");

const fullNameSchema = z
  .string()
  .min(2, "El nombre debe tener al menos 2 caracteres")
  .max(100, "El nombre no puede exceder 100 caracteres")
  .regex(
    /^[a-zA-ZáéíóúñÑÁÉÍÓÚüÜ\s'-]+$/,
    "Solo se permiten letras, espacios, guiones y apóstrofes",
  )
  .trim();

// ============================================================================
// PUBLIC SCHEMAS
// ============================================================================

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, "La contraseña es requerida"),
});

export const registerSchema = z.object({
  fullName: fullNameSchema,
  email: emailSchema,
  password: passwordSchema,
  acceptTerms: z.boolean().refine((val) => val === true, {
    message: "Debes aceptar los términos y condiciones",
  }),
});

export const forgotPasswordSchema = z.object({
  email: emailSchema,
});

export const resetPasswordSchema = z.object({
  token: z.string().min(1, "Token inválido"),
  newPassword: passwordSchema,
});

export const verifyEmailSchema = z.object({
  token: z.string().min(1, "Token inválido"),
});

// ============================================================================
// TYPE INFERENCE
// ============================================================================

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;
export type VerifyEmailInput = z.infer<typeof verifyEmailSchema>;

// ============================================================================
// VALIDATION HELPERS
// ============================================================================

/**
 * Validates data against a schema and returns typed result
 */
export function validate<T>(
  schema: z.ZodSchema<T>,
  data: unknown,
):
  | { success: true; data: T }
  | { success: false; errors: Record<string, string> } {
  const result = schema.safeParse(data);

  if (result.success) {
    return { success: true, data: result.data };
  }

  // Transform Zod errors to field-error map
  const errors: Record<string, string> = {};
  result.error.issues.forEach((issue) => {
    const path = issue.path.join(".");
    errors[path] = issue.message;
  });

  return { success: false, errors };
}

/**
 * Validates a single field against a schema
 */
export function validateField(
  schema: z.ZodObject<z.ZodRawShape>,
  field: string,
  value: unknown,
): string | null {
  const fieldSchema = schema.shape[field];
  if (!fieldSchema) return null;

  const result = (fieldSchema as z.ZodTypeAny).safeParse(value);
  if (result.success) return null;

  return result.error.issues[0]?.message || "Error de validación";
}
