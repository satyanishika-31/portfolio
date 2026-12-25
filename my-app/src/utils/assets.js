import { availableAssets } from 'virtual:portfolio-assets'

const availableSet = new Set(
  (availableAssets.documents || []).map((name) => name.toLowerCase()),
)

export function isDocumentAvailable(fileName) {
  if (!fileName) return false
  return availableSet.has(fileName.toLowerCase())
}

export function getProfileImageUrl() {
  return availableAssets.profileImage || null
}

export function getMissingDocuments(allDocs) {
  return allDocs.filter((doc) => !isDocumentAvailable(doc.fileName))
}
