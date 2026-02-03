export const formatDate = (dateString: string | undefined, lang: 'en' | 'de'): string => {
    if (!dateString) return '';

    // Try to split by dot (DD.MM.YYYY)
    const parts = dateString.split('.');
    if (parts.length !== 3) return dateString;

    const day = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10) - 1; // Month is 0-indexed
    const year = parseInt(parts[2], 10);

    const date = new Date(year, month, day);

    if (isNaN(date.getTime())) return dateString;

    if (lang === 'de') {
        // German format: DD.MM.YYYY
        return date.toLocaleDateString('de-DE', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });
    } else {
        // English format: MMM DD, YYYY (e.g., Dec 19, 2025)
        return date.toLocaleDateString('en-US', {
            month: '2-digit',
            day: '2-digit',
            year: 'numeric'
        });
    }
};
