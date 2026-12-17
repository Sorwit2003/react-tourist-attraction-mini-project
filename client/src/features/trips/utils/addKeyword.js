export function addKeyword(searchText, keyword) {
    const keywords = searchText.split(/\s+/).filter(Boolean);
    if (!keywords.includes(keyword)) keywords.push(keyword);
    return keywords.join(" ");
  }