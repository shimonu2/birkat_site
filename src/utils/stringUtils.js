export const stripHtml = (html) => {
    if (!html) return '';

    // Replace block tags with newlines to preserve structure
    let text = html.replace(/<\/?(div|p|br|li|h[1-6])\s*\/?>/gi, '\n');

    // Remove all other tags
    text = text.replace(/<[^>]+>/g, '');

    // Decode common entities
    text = text.replace(/&nbsp;/g, ' ')
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"');

    // Clean up multiple newlines and spaces
    text = text.replace(/\n\s*\n/g, '\n').trim();

    return text;
};
