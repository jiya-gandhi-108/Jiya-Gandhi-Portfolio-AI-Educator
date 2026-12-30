// The search behind the one-minute lesson. It really runs in the browser: the pretend library's
// rules are cut into chunks, each chunk is scored against the question, and the best one wins.
export const ideas = [
  'Borrowing. Members can borrow 5 books at a time. Each book is due back in 21 days.',
  'Late returns. Late books cost ₹5 a day. The fine stops at ₹150 per book.',
  'Lost books. If you lose a book, pay its price plus ₹100. Tell us within 7 days.',
  'Study rooms. Rooms are free for 2 hours. Reserve one a day ahead at the front desk.',
]

export const questions = [
  { q: 'What’s the biggest fine for a late book?', needs: '₹150', idea: 1 },
  { q: 'How long can I use a study room?', needs: '2 hours', idea: 3 },
  { q: 'What do I pay if I lose a book?', needs: 'price plus ₹100', idea: 2 },
]

export const sizes = [
  { id: 'small', label: 'Too small' },
  { id: 'idea', label: 'One idea each' },
  { id: 'big', label: 'Too big' },
]

const STOP = new Set('a an and are at can do for how i if in is it its long of one s the to use what you'.split(' '))
export const wordCount = (t) => t.split(/\s+/).filter(Boolean).length
const terms = (t) => t.toLowerCase().replace(/[^a-z0-9₹\s]/g, ' ').split(/\s+/).filter((w) => w && !STOP.has(w)).map((w) => w.replace(/s$/, ''))

export function makeChunks(size) {
  if (size === 'idea') return ideas
  if (size === 'big') return [ideas.join(' ')]
  const w = ideas.join(' ').split(' ')
  return Array.from({ length: Math.ceil(w.length / 5) }, (_, i) => w.slice(i * 5, i * 5 + 5).join(' '))
}

// tf-idf: words that appear in fewer chunks count for more
export function search(question, chunks) {
  const docs = chunks.map(terms)
  const scores = docs.map((d) => terms(question).reduce((sum, w) => {
    const tf = d.filter((x) => x === w).length
    const df = docs.filter((x) => x.includes(w)).length
    return sum + (tf ? tf * Math.log(1 + docs.length / df) : 0)
  }, 0))
  return scores.indexOf(Math.max(...scores))
}

export function run(qi, size) {
  const item = questions[qi]
  const chunks = makeChunks(size)
  const best = search(item.q, chunks)
  const sent = wordCount(chunks[best])
  return { chunks, best, sent, found: chunks[best].includes(item.needs), useful: Math.min(sent, wordCount(ideas[item.idea])) }
}
