export interface CandidateFormType {
  candidateGuid?: string
  first_name: string
  last_name: string
  email: string
  mobile_number: string
  technologies?: TechnologyFormType[]
  experience?: string
  hiring_status?: string
  document?: string | null | File
  invited_on: string | null
  applied_on: string | null
}

export interface CandidateFormTypeEdit {
  candidateGuid?: string
  first_name: string
  last_name: string
  email: string
  mobile_number: string
  technologies: TechnologyFormType
  experience?: string | number
  hiring_status?:
    | string
    | {
        id: number
        name: string
      }[]
  document?: string | null
  invited_on: Dayjs | null
  applied_on: Dayjs | null
}

export interface CandidateFormModalType {
  mode: string
  data: CandidateFormType
}

export interface LoginDetails {
  username: string
  password: string
}

export interface TechnologyFormType {
  id?: string
  name?: string
  passingPercentage?: string | number
}

export interface QueTimeFormType {
  id?: number
  noOfQuestion: number | undefined
  questionTime: number | undefined
}

export interface TechnologyFormModalType {
  mode?: string
  data: TechnologyType
}
export interface AssessmentFormType {
  first_name: string
  last_name: string
  email: string
  mobile_number: string
  technologies: string | undefined
  experience: string | undefined
  hiring_status: string | undefined
  document: string | null
  invited_on: string | null
  applied_on: string | null
}

export interface AssessmentFormModalType {
  mode: string
  data: AssessmentFormType
}

export interface CandidateLoginUser {
  token?: string
  firstname: string
  lastname: string
  email: string
  technology: string
  experience: number
}

export interface CandidateLogin {
  first_name: string
  last_name: string
  email: string
  technologies: string
  experience: string
}

export interface ResetPasswordUser {
  newPassword: string
  confirmPassword: string
}

export interface TechnologyType {
  id?: number
  name: string
}

export interface QueTimeType {
  id?: number
  noOfQuestion: number | undefined
  questionTime: number | undefined
}

export interface ExpFormType {
  id?: number
  name: string
  // color_code: string
}

export interface PaginationType {
  page: number
  pageSize: number
  totalItems: number
  order?: string
}

export interface CandidateType {
  id: string
  candidateGuid: string
  first_name: string
  last_name: string
  email: string
  mobile_number: string
  experience: number
  hiring_status: number
  document: string
  createdAt: string
  updatedAt: string
  invited_on: string
  applied_on: string
  Technology: TechnologyType[]
  Experience: TechnologyType
  Hiringstatus: TechnologyType
}

export interface DynamicQuestionsType {
  question_type: number | null
  questions: string
  option_one: string
  option_two: string
  option_three: string
  option_four: string
  correct_answer: string | undefined
  correct_answer_checkbox?: string | undefined
}
export interface AssessmentDataType {
  technology: number | null
  experience: number | null
  dynamicQuestion: DynamicQuestionsTypep[]
}
export interface ViewAssessmentType {
  id?: number
  name: string
}

export interface HiringStatusType {
  id?: number
  name: string
  // color_code: string
}
export interface QueTimeFormType {
  id?: number
  questionTime: number
  noOfQuestion: number
}

export interface PaginationType {
  page: number
  pageSize: number
  totalItems: number
  order?: string
}

export interface QuestionAnswerType {
  id: number
  question_id: number
  answer: string
  is_correct: number
}

export interface QuestionDataType {
  id: number
  technology_id: number
  experience_id: number
  questiontype_id: number
  question: string
  answers: QuestionAnswerType[]
}

export interface ChangePasswordType {
  currentPassword: string
  newPassword: string
  confirmPassword: string
}

export interface RecruiterDataType {
  user_name: string
  email_address: string
  mobile_number: string
  password?: string
}

export interface RecruiterModalType {
  mode?: string
  data: RecruiterDataType
}
