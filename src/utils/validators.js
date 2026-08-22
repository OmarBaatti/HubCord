export function isRequired(value) {
  return Boolean(value && value.trim().length > 0)
}

export function hasMinLength(value, min) {
  return value.trim().length >= min
}

export function isValidUrl(value) {
  try {
    new URL(value)
    return true
  } catch {
    return false
  }
}