const SEARCH_API_URL = 'https://openlibrary.org/search.json';
const WORKS_API_URL = 'https://openlibrary.org/works';
const AUTHORS_API_URL = 'https://openlibrary.org/authors';
const COVERS_API_URL = 'https://covers.openlibrary.org/b/id';

export const searchBooks = async (query) => {
  if (!query) return [];
  
  try {
    const response = await fetch(`${SEARCH_API_URL}?q=${encodeURIComponent(query)}&limit=20`);
    if (!response.ok) throw new Error('Network response was not ok');
    
    const data = await response.json();
    
    return data.docs.map(doc => ({
      id: doc.key, // usually formatted as /works/OL12345W
      title: doc.title,
      author: doc.author_name ? doc.author_name.join(', ') : 'Unknown Author',
      cover_i: doc.cover_i,
      first_publish_year: doc.first_publish_year
    }));
  } catch (error) {
    console.error("Error searching books:", error);
    return [];
  }
};

export const getBookDetails = async (workId) => {
  try {
    // workId might already include '/works/', so we construct URL carefully
    const id = workId.replace('/works/', ''); 
    const response = await fetch(`${WORKS_API_URL}/${id}.json`);
    if (!response.ok) throw new Error('Network response was not ok');
    
    const data = await response.json();
    
    // Description can be a string or an object { value: "..." }
    let description = 'No overview available.';
    if (data.description) {
      description = typeof data.description === 'string' 
        ? data.description 
        : data.description.value;
    }

    let authorId = null;
    if (data.authors && data.authors.length > 0) {
       // OpenLibrary formats this weirdly across different books.
       // E.g. { author: { key: "/authors/OL123" } }
       // or { key: "/authors/OL123" }
       const firstAuthorWrapper = data.authors[0];
       if (firstAuthorWrapper.author && firstAuthorWrapper.author.key) {
           authorId = firstAuthorWrapper.author.key;
       } else if (firstAuthorWrapper.key) {
           authorId = firstAuthorWrapper.key;
       }
    }

    return {
      title: data.title,
      description: description,
      authorId: authorId,
    };
  } catch (error) {
    console.error(`Error fetching details for work ${workId}:`, error);
    return null;
  }
};

export const getAuthorDetails = async (authorKey) => {
  if (!authorKey) return null;
  
  try {
    const id = authorKey.replace('/authors/', '');
    const response = await fetch(`${AUTHORS_API_URL}/${id}.json`);
    if (!response.ok) throw new Error('Network response was not ok');
    
    const data = await response.json();
    
    let bio = 'No author biography available.';
    if (data.bio) {
      bio = typeof data.bio === 'string' ? data.bio : data.bio.value;
    }
    
    return {
      name: data.name,
      bio: bio
    };
  } catch (error) {
    console.error(`Error fetching author ${authorKey}:`, error);
    return null;
  }
};

export const getCoverUrl = (coverId, size = 'L') => {
  if (!coverId) return null; // We could return a placeholder URL here
  return `${COVERS_API_URL}/${coverId}-${size}.jpg`;
};

export const getBookRatings = async (workId) => {
  try {
    const id = workId.replace('/works/', ''); 
    const response = await fetch(`${WORKS_API_URL}/${id}/ratings.json`);
    if (!response.ok) throw new Error('Network response was not ok');
    
    const data = await response.json();
    return {
      average: data?.summary?.average || 0,
      count: data?.summary?.count || 0,
    };
  } catch (error) {
    console.error(`Error fetching ratings for work ${workId}:`, error);
    return { average: 0, count: 0 };
  }
};
