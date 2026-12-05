export const countWords = (value = '') => {

  const trimmed = value.trim()

  return trimmed
    ? trimmed.split(/\s+/).length
    : 0

}