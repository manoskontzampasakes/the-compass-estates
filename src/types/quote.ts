export type QuoteStatus =
  | "NEW"
  | "CONTACTED"
  | "IN_PROGRESS"
  | "COMPLETED"
  | "CANCELLED";

export type EmailStatus = "PENDING" | "SENT" | "FAILED" | "NOT_CONFIGURED";

export type QuotationRequest = {
  id: string;
  reference: string;
  customer_name: string;
  email: string;
  phone: string;
  service_category: string;
  project_location: string;
  description: string;
  budget: string | null;
  attachments: unknown;
  privacy_consent: boolean;
  status: QuoteStatus;
  email_status: EmailStatus;
  email_error: string | null;
  created_at: string;
  updated_at: string;
};
