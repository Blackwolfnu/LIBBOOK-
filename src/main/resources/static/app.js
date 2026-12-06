const libraryResults = document.getElementById('libraryResults');
const seatLibrary = document.getElementById('seatLibrary');
const seatResults = document.getElementById('seatResults');
const bookResults = document.getElementById('bookResults');

async function request(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error('The server could not complete the request.');
  return response.json();
}
function showError(target, message) {
  target.textContent = message;
}
function renderLibraries(libraries) {
  if (!libraries.length) { libraryResults.innerHTML = '<p class="muted">No libraries found. Try another city or name.</p>'; return; }
  libraryResults.innerHTML = libraries.map(lib => `
    <article class="library-card">
      <h3>${escapeHtml(lib.name)}</h3>
      <p>📍 ${escapeHtml(lib.address)}, ${escapeHtml(lib.city)}</p>
      <p>Opening hours: ${escapeHtml(lib.openingHours)}</p>
      <span class="tag">Library</span>
    </article>`).join('');
  seatLibrary.innerHTML = '<option value="">Choose a library</option>' +
    libraries.map(lib => `<option value="${lib.id}">${escapeHtml(lib.name)}</option>`).join('');
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
async function loadLibraries(search = '') {
  try {
    const libraries = await request('/api/libraries?search=' + encodeURIComponent(search));
    renderLibraries(libraries);
  } catch (error) { showError(libraryResults, 'Unable to load libraries. Make sure the Java server is running.'); }
}
document.getElementById('searchLibraries').addEventListener('click', () => {
  loadLibraries(document.getElementById('librarySearch').value.trim());
});
document.getElementById('librarySearch').addEventListener('keydown', event => {
  if (event.key === 'Enter') loadLibraries(event.target.value.trim());
});
seatLibrary.addEventListener('change', async event => {
  if (!event.target.value) { seatResults.textContent = 'Choose a library to view seats.'; return; }
  try {
    const seats = await request(`/api/libraries/${event.target.value}/seats`);
    const available = seats.filter(seat => seat.available).length;
    seatResults.innerHTML = `<strong>${available} of ${seats.length} seats available</strong>
      <div class="seat-grid">${seats.map(seat => `<div class="seat ${seat.available ? 'available' : ''}">${escapeHtml(seat.seatCode)}</div>`).join('')}</div>
      <p class="legend">Green: available &nbsp; Pink: occupied</p>`;
  } catch (error) { showError(seatResults, 'Could not retrieve seat information.'); }
});
async function searchBooks() {
  const query = document.getElementById('bookSearch').value.trim();
  try {
    const books = await request('/api/books?query=' + encodeURIComponent(query));
    if (!books.length) { bookResults.textContent = 'No matching books found.'; return; }
    bookResults.innerHTML = books.map(book => `<div class="book-row">
      <strong>${escapeHtml(book.title)}</strong><span>By ${escapeHtml(book.author)}</span><br>
      <span class="${book.availableCopies > 0 ? 'available-text' : 'unavailable-text'}">
        ${book.availableCopies > 0 ? book.availableCopies + ' copies available' : 'Currently unavailable'}
      </span></div>`).join('');
  } catch (error) { showError(bookResults, 'Could not search books.'); }
}
document.getElementById('searchBooks').addEventListener('click', searchBooks);
document.getElementById('bookSearch').addEventListener('keydown', event => { if (event.key === 'Enter') searchBooks(); });
loadLibraries();
searchBooks();
