export function newDiaryEntry(date, title, imageUrl, dContent) {
  return {
    uniqueId: crypto.randomUUID(),
    date: date,
    title: title,
    imageUrl: imageUrl,
    dContent: dContent,
  };
}
