export interface PaginationOptions {
  offset?: number
  limit?: number
}

export interface BaseResponse <T> {
  total_count: number
  items: T[]
}

export interface BankAccountResponse {
  id: string
  bic: string
  iban: string
  contract_id: string
  customer_information: {
    name: string
    business_id: string | null
    contact_person: string | null
    contact_person_ssn: string | null
    contact_person_email: string | null
    contact_person_phone: string | null
  } | null | undefined
  balance?: number | null
  balance_date?: string | null
}

export type BankAccountListResponse = BaseResponse<BankAccountResponse>

export interface BankAccountStatementResponse {
  id: string
  from: string
  to: string
  legal_sequence_number: string
  entries: {
    entry_reference: number
    archive_id: string
    booking_date: string
    value_date: string
    payment_date: string
    booking_information: string
    amount: number
    receiver: string
    receiver_account: string
    debitor: string
    reference_number: string
    additional_information: string[]
  }[]
  balances: {
    booking_date: string
    amount: number
    available_amount?: number
  }[]
  created_at: string
  updated_at: string
  servicer_name: string
  servicer_bic: string
  account_owner_name: string
  currency: string
  test: boolean
  transaction_summary: {
    entry_count: number
    credit_count: number
    credit_amount: number
    debit_count: number
    debit_amount: number
  }
  bank_account: BankAccountResponse & {
    deleted_at?: string | null
    restored_at?: string | null
    created_at?: string | null
    updated_at?: string | null
    test: boolean
  }
}

export type BankAccountStatementListResponse = BaseResponse<Omit<BankAccountStatementResponse, 'entries'>>

export interface OutboundPaymentResponse {
  id: string
  source: string
  recipient_name: string
  recipient_iban: string
  recipient_bic: string
  amount: number
  reference_number: string | null
  message: string | null
  payment_date: string
  vendor_reference: string | null
  idempotency_key: string | null
  status: string | null
  status_details: string | null
  created_at: string
  updated_at: string
  bank_account: BankAccountResponse
}

export type OutboundPaymentListResponse = BaseResponse<OutboundPaymentResponse>

export interface InboundPaymentResponse {
  id: string
  bank_account_id: string
  debitor_name: string
  amount: number
  reference_number: string | null
  message: string | null
  payment_date: string
  archive_id: string | null
  booking_date: string | null
  created_at: string
  updated_at: string
  bank_account: BankAccountResponse
}

export type InboundPaymentListResponse = BaseResponse<InboundPaymentResponse>

export type BankAccountTransactionSource = 'camt053' | 'tito' | 'psd2'

export type BankAccountTransactionDirection = 'in' | 'out'

export interface BankAccountTransactionResponse {
  id: string
  bank_account: BankAccountResponse
  bank_account_statement: string | null
  source: BankAccountTransactionSource
  booking_date: string
  value_date: string | null
  payment_date: string | null
  /** Signed amount, negative means money out */
  amount: number
  currency: string
  direction: BankAccountTransactionDirection
  /** Payer for incoming, payee for outgoing transactions */
  counterparty_name: string | null
  counterparty_iban: string | null
  counterparty_bic: string | null
  reference_number: string | null
  /** Unstructured remittance lines joined with "\n" */
  message: string | null
  end_to_end_id: string | null
  archive_id: string | null
  bank_transaction_code: string | null
  description: string | null
  created_at: string
  updated_at: string
}

export type BankAccountTransactionListResponse = BaseResponse<BankAccountTransactionResponse>

export interface BankAccountTransactionFilters extends PaginationOptions {
  bank_account?: string | null
  /** YYYY-MM-DD, inclusive */
  booking_date_min?: string | null
  /** YYYY-MM-DD, inclusive */
  booking_date_max?: string | null
  direction?: BankAccountTransactionDirection | null
  /** Absolute value */
  amount_min?: number | string | null
  /** Absolute value */
  amount_max?: number | string | null
  has_reference?: boolean | null
  reference_number?: string | null
  counterparty_iban?: string | null
  q?: string | null
  source?: BankAccountTransactionSource | null
  /** ISO timestamp, incremental sync cursor */
  updated_after?: string | null
}

export interface WebhookResponse {
  id: string
  description: string | null
  url: string | null
  test: boolean
  production: boolean
  created_at: string
  updated_at: string
}

export type WebhookListResponse = BaseResponse<WebhookResponse>

export interface CallResponse {
  id: string
  certificate_id: string
  file_type: string
  content: string
  response: string
  created_at: string
}

export type CallListResponse = BaseResponse<CallResponse>

export type CertificateResponse = {
  id: string
  shared: boolean
  bic: string
} | {
  id: string
  not_after: string
  not_before: string
  subject: string
  bank_customer_id: string | null
  bank_target_id: string | null
  bic: string | null
  certificate_type: string | null
  test: boolean
}

export type CertificateListResponse = BaseResponse<CertificateResponse>

export interface ApiKeyResponse {
  id: string
  description: string
  user_id: number
  public_key: string
  private_key: string
  api_key: string
}
