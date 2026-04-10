export const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
export const phonePattern = /^\+?[0-9()\-\s]{10,20}$/

export const validateField = (name, value) => {
  if (!value && !['notes', 'description'].includes(name)) return 'Required'
  if (name.toLowerCase().includes('email') && value && !emailPattern.test(value)) return 'Invalid email'
  if (name.toLowerCase().includes('phone') && value && !phonePattern.test(value)) return 'Invalid phone'
  return ''
}

export const formatPhone = (value) => {
  const digits = value.replace(/\D/g, '').slice(0, 10)
  if (digits.length < 4) return digits
  if (digits.length < 7) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`
}
