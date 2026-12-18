import Qs from 'qs'

import BaseSubClient from '../baseSubClient.js'
import type {
  BankAccountTransactionFilters,
  BankAccountTransactionListResponse,
  BankAccountTransactionResponse
} from '../types.js'

export default class BankAccountTransactions extends BaseSubClient {
  fetchV2(opts: BankAccountTransactionFilters = {}) {
    return this.base.get<BankAccountTransactionListResponse>('/v2/bank-account-transactions?' + Qs.stringify(opts, { skipNulls: true }))
  }

  getV2(id: string) {
    return this.base.get<BankAccountTransactionResponse>(`/v2/bank-account-transactions/${encodeURIComponent(id)}`)
  }
}
