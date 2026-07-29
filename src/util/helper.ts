export const routes = {
  tests: '/auth/candidatelogin',
  masterRecords: '/admin/masterRecords',
  assessment: '/admin/assessments',
  forgotPassword: '/auth/forgot-password',
  login: '/auth/login',
  candidateListing: '/admin/candidateListing',
  createAssessment: '/admin/createAssessment',
  candidateLogin: '/auth/candidatelogin',
  candidateInstruction: '/candidate/candidateInstruction',
  candidateSuccess: '/candidate/candidatesuccess',
  candidateTest: '/candidate/tests',
  candidateTestFail: '/candidate/candidateTestFail',
  recruiter: '/admin/recruiter',
}

export const ltrim = (str: string) => {
  if (!str) return str
  return str.replace(/^\s+/g, '')
}

export const userType = {
  admin: 1,
  recruiter: 2,
  user: 3,
}
