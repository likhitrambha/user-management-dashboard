export const validateUser = ({ firstName, lastName, email }) => {
  const errors = {}
  if (!firstName || !firstName.trim()) errors.firstName = 'First name is required'
  if (!lastName || !lastName.trim()) errors.lastName = 'Last name is required'
  if (!email || !email.trim()) errors.email = 'Email is required'
  else if (!/\S+@\S+\.\S+/.test(email)) errors.email = 'Invalid email format'
  return errors
}
