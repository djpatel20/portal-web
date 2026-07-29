import { LoginDetails } from 'src/types/module'
import * as Yup from 'yup'

export const candidateFormSchema = Yup.object().shape({
  first_name: Yup.string()
    .trim()
    .required('Please enter first name.')
    .matches(/^\S*$/, 'first name cannot contain white spaces.'),
  last_name: Yup.string()
    .trim()
    .required('Please enter last name.')
    .matches(/^\S*$/, 'last name cannot contain white spaces.'),
  email: Yup.string()
    .required('Please enter email address')
    .matches(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please enter valid email address'),
  mobile_number: Yup.string()
    .matches(
      /^[0-9]{10,}$/,
      'Please enter a valid phone number with at least 10 digits'
    )
    .max(10, 'Phone number must not exceed 10 digits')
    .required('Please enter phone number'),
  // technologies: Yup.string().required('Please select technology'),
  technologies: Yup.array()
    .required('Please select at least one technology')
    .test('custom-validation', 'Custom validation message', function (value) {
      if (!value || value.length === 0) {
        return this.createError({
          message: 'Please select at least one technology',
          path: 'technologies',
        })
      }

      return true
    }),
  experience: Yup.string().required('Please select experience'),
  hiring_status: Yup.string().required('Please select status'),
  invited_on: Yup.date().required('Please select date'),
  applied_on: Yup.date().required('Please select date'),
  // .test(
  //   'is-after-invited',
  //   'Applied date must be equal or after invited date',
  //   function (value) {
  //     // eslint-disable-next-line @typescript-eslint/no-explicit-any
  //     const invitedDate: any = this.parent.invited_on
  //     if (!invitedDate || !value) {
  //       return true
  //     }

  //     return value >= invitedDate
  //   }
  // ),
})

export const assessmentFormSchema = Yup.object().shape({
  first_name: Yup.string().required('Please enter first name'),
  last_name: Yup.string().required('Please enter last name'),
  email: Yup.string()
    .required('Please enter email address')
    .matches(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please enter valid email address'),
  mobile_number: Yup.string().required('Please enter phone number'),
  technologies: Yup.string().required('Please select technology'),
  experience: Yup.string().required('Please select experience'),
  hiring_status: Yup.string().required('Please select status'),
  invited_on: Yup.date().required('Please select date'),
  applied_on: Yup.date().required('Please select date'),
})

export const technologyFormSchema = Yup.object().shape({
  name: Yup.string().trim().required('Please enter technology.'),
  // .matches(/^\S*$/, 'Technology name cannot contain white spaces.'),
  passingPercentage: Yup.number()
    .required('Please enter passing percentage.')
    .min(1, 'Passing percentage must be at least 1.')
    .max(100, 'Passing percentage must be at most 100.'),
})

export const queTimeFormSchema = Yup.object().shape({
  noOfQuestion: Yup.number()
    .required('Please enter number of questions.')
    .min(1, 'No of questions cannot be less than 1.'),
  questionTime: Yup.number()
    .required('Please enter time')
    .min(1, 'Time cannot be less than 1.'),
})

export const experienceFormSchema = Yup.object().shape({
  name: Yup.string().required('Please enter experience.'),
})
export const hiringStatusFormSchema = Yup.object().shape({
  name: Yup.string().required('Please enter hiring status.'),
})

export const emailResetPassword = Yup.object().shape({
  email: Yup.string()
    .required('Please enter email address')
    .matches(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please enter valid email address'),
})

export const passwordValidationSchema = Yup.object().shape({
  newPassword: Yup.string()
    .required('Please enter your new password.')
    .matches(
      /^(?=.*[A-Z])(?=.*[0-9])(?=.*[@#$%^&+=!])(?=.{8,})/,
      'Password must contain at least one uppercase letter, one number, one special character and should be 8 characters long.'
    )
    .min(8, 'Password must be at least 8 characters'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('newPassword')], 'Passwords must match')
    .required('Please confirm your new password.'),
})

export const loginUser: Yup.ObjectSchema<LoginDetails> = Yup.object().shape({
  username: Yup.string()
    .required('Please enter email address')
    .matches(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please enter valid email address'),
  password: Yup.string().required('Please enter your password'),
})

export const changePasswordSchema = Yup.object().shape({
  currentPassword: Yup.string().required('Please enter your current password '),
  newPassword: Yup.string()
    .required('Please enter your new password.')
    .matches(
      /^(?=.*[A-Z])(?=.*[0-9])(?=.*[@#$%^&+=!])(?=.{8,})/,
      'Password must contain at least one uppercase letter, one number, one special character and should be 8 characters long.'
    )
    .min(8, 'Password must be at least 8 characters'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('newPassword')], 'Passwords must match')
    .required('Please confirm your new password.'),
})

export const recruiterAddFormSchema = Yup.object().shape({
  user_name: Yup.string().required('Please enter name.'),
  email_address: Yup.string()
    .required('Please enter email address')
    .matches(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please enter valid email address'),
  mobile_number: Yup.string()
    .matches(
      /^[0-9]{10,}$/,
      'Please enter a valid phone number with at least 10 digits'
    )
    .max(10, 'Phone number must not exceed 10 digits')
    .required('Please enter phone number'),
  password: Yup.string()
    .required('Please enter password.')
    .matches(
      /^(?=.*[A-Z])(?=.*[0-9])(?=.*[@#$%^&+=!])(?=.{8,})/,
      'Password must contain at least one uppercase letter, one number, one special character and should be 8 characters long.'
    )
    .min(8, 'Password must be at least 8 characters')
    .matches(/^\S*$/, 'password cannot contain white spaces.'),
})

export const recruiterEditFormSchema = Yup.object().shape({
  user_name: Yup.string().required('Please enter name.'),
  email_address: Yup.string()
    .required('Please enter email address')
    .matches(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please enter valid email address'),
  mobile_number: Yup.string()
    .matches(
      /^[0-9]{10,}$/,
      'Please enter a valid phone number with at least 10 digits'
    )
    .max(10, 'Phone number must not exceed 10 digits')
    .required('Please enter phone number'),
})
