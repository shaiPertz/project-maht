import axios from 'axios';

const AXIOS = axios.create({
    timeout: 8000,
});

/** ניסיון להביא כריכה מ-Open Library לפי ISBN (L→M→S) */
async function getOpenLibraryCover(isbn13, isbn10) {
    const isbns = [isbn13, isbn10].filter(Boolean);
    for (const isbn of isbns) {
        for (const size of ['L', 'M', 'S']) {
            const url = `https://covers.openlibrary.org/b/isbn/${isbn}-${size}.jpg`;
            try {
                const head = await AXIOS.head(url);
                if (head.status >= 200 && head.status < 300) return url;
            } catch { /* ממשיכים לנסות */ }
        }
    }
    return null;
}

/** ניסיון “להגדיל” תמונת Google (לא תמיד קיים קובץ גדול) */
async function upscaleGoogleThumb(thumbnailUrl) {
    if (!thumbnailUrl) return null;
    let url = thumbnailUrl.replace('http://', 'https://');

    // לפעמים מופיע zoom=1 או zoom=2 – ננסה zoom=0 (גדול יותר)
    if (url.includes('zoom=')) {
        url = url.replace(/zoom=\d/, 'zoom=0');
    } else {
        const hasQuery = url.includes('?');
        url = url + (hasQuery ? '&' : '?') + 'zoom=0';
    }

    try {
        const head = await AXIOS.head(url);
        if (head.status >= 200 && head.status < 300) return url;
    } catch { /* נוותר אם אין */ }
    return null;
}

/** בחירת התוצאה הכי מתאימה לפי התאמת כותרת (case-insensitive, טרימינג) */
function pickBestGoogleItem(items, title) {
    if (!items?.length) return null;
    const norm = s => (s || '').trim().toLowerCase();
    const want = norm(title);

    // חפש התאמה מדויקת בכותרת ראשית או בכותרת משנה
    const exact = items.find(it => {
        const v = it.volumeInfo || {};
        return norm(v.title) === want || norm(v.subtitle) === want;
    });
    return exact || items[0];
}

export const fetchBookFromGoogle = async (title) => {
    try {
        // טיפ: fields מגביל שדות ומאיץ, maxResults מגדיל סיכוי להתאמה טובה
        const q = encodeURIComponent(`intitle:${title}`);
        const url = `https://www.googleapis.com/books/v1/volumes?q=${q}&maxResults=5&printType=books&fields=items(id,volumeInfo(title,subtitle,authors,description,categories,pageCount,publishedDate,language,imageLinks,industryIdentifiers))`;

        const res = await AXIOS.get(url);
        const googleBook = pickBestGoogleItem(res.data.items, title);
        if (!googleBook) return null;

        const volume = googleBook.volumeInfo || {};

        // חילוץ ISBN-13/10 אם קיימים
        const ids = volume.industryIdentifiers || [];
        const isbn13 = ids.find(x => x.type === 'ISBN_13')?.identifier || null;
        const isbn10 = ids.find(x => x.type === 'ISBN_10')?.identifier || null;

        // 1) נסה Open Library
        let image =
            (await getOpenLibraryCover(isbn13, isbn10)) ||
            // 2) נסה להגדיל את google thumbnail
            (await upscaleGoogleThumb(volume.imageLinks?.thumbnail)) ||
            // 3) fallback לתמונה המקורית של גוגל אם קיימת
            volume.imageLinks?.thumbnail ||
            // 4) placeholder פנימי שלך
            '/images/placeholder-book.png';

        return {
            title: volume.title,
            authors: volume.authors || [],
            description: volume.description || '',
            categories: volume.categories || [],
            pageCount: volume.pageCount ?? null,
            publishedDate: volume.publishedDate || '',
            image,
            language: volume.language || 'en',
            googleId: googleBook.id,
            isbn13,
            isbn10,
        };
    } catch (err) {
        console.error('שגיאה בשליפת ספר מ-Google Books:', err.message);
        return null;
    }
};
