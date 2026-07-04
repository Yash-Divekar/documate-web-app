async function scrapeDocs(baseUrl) {
  const visited = new Set();
  const queue = [baseUrl];
  const pages = [];

  while(queue.length > 0){
    const url = queue.shift();
    if(visited.has(url)) continue;
    visited.add(url);

    try{
      const res = await fetch(url);
      const html = await res.text();
      const parser = new DOMParser();
      const doc = parser.parseFromString(html, "text/html");

      const content = doc.body.innerText;
      pages.push({ url, content });

      const links = Array.from(doc.querySelectorAll("a"))
        .map(a=>a.href)
        .filter(h=>h.startsWith(baseUrl) && !visited.has(h));
      queue.push(...links);
    }catch(e){ console.error(e); }
  }
  return pages;
}

chrome.runtime.onMessage.addListener(async (msg, sender, sendResponse) => {
  if(msg.action==="scrape"){
    const pages = await scrapeDocs(msg.baseUrl);
    sendResponse({ pages });
  }
});
