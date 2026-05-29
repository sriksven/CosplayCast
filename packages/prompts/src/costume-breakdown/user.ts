export function buildCostumeBreakdownUserPrompt(characterName: string, franchise: string): string {
  return `Generate a complete costume shopping list for:\nCharacter: ${characterName}\nFranchise: ${franchise}\n\nReturn the list as a JSON array.`;
}
