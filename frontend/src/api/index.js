import { realAuthApi } from './authApi'
import { mockAuthApi } from './mock/authMock'
import { realComplaintApi } from './complaintApi'
import { mockComplaintApi } from './mock/complaintMock'

const useMock = import.meta.env.VITE_USE_MOCK === 'true'

export const authApi = useMock ? mockAuthApi : realAuthApi
export const complaintApi = useMock ? mockComplaintApi : realComplaintApi