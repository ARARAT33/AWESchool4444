export function generateUserId() {
  return 'user_' + Math.random().toString(36).slice(2, 15)
}

export function generateShareCode() {
  return Math.random().toString(36).slice(2, 8).toUpperCase()
}

export function importSignedData(json: string) {
  try {
    const data = JSON.parse(json)
    return { success: true, data }
  } catch {
    return { success: false, error: 'Invalid JSON' }
  }
}
