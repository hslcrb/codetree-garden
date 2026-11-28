export function filterGallery(works, medium, query) {
  const term = query.trim().normalize('NFC').toLocaleLowerCase();
  return works.filter(work => {
    const searchable = [work.title, work.author, work.authorHandle, work.technology, work.description]
      .filter(Boolean).join(' ').normalize('NFC').toLocaleLowerCase();
    return (medium === '전체' || work.medium === medium) && searchable.includes(term);
  });
}
