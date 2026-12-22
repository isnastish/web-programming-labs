import { calculateStats, countByCategory } from './collection.js';
import { formatAverage, formatGenre, formatNumber } from './format.js';
import { GENRES } from './types/book.js';
const NO_VALUE = '–';
function createStat(term, value) {
    const pair = document.createElement('div');
    const dt = document.createElement('dt');
    const dd = document.createElement('dd');
    dt.textContent = term;
    dd.textContent = value;
    pair.append(dt, dd);
    return pair;
}
function formatOrDash(value, format) {
    return value === null ? NO_VALUE : format(value);
}
// Describes exactly the books it is given: the ones shown in the catalog.
export function renderStats(container, books) {
    const stats = calculateStats(books);
    const counts = countByCategory(books);
    const genres = GENRES.filter((genre) => counts[genre] > 0);
    container.replaceChildren(createStat('Кількість книг', formatNumber(stats.count)), createStat('Сторінок у середньому', formatOrDash(stats.averagePages, formatAverage)), createStat('Найменше сторінок', formatOrDash(stats.minPages, formatNumber)), createStat('Найбільше сторінок', formatOrDash(stats.maxPages, formatNumber)), 
    // Years go without the thousands separator
    createStat('Найдавніший рік', formatOrDash(stats.oldestYear, String)), createStat('Найновіший рік', formatOrDash(stats.newestYear, String)), createStat('Прочитано', formatNumber(stats.readCount)), ...genres.map((genre) => createStat(formatGenre(genre), formatNumber(counts[genre]))));
}
//# sourceMappingURL=stats.js.map