export const getQuestions = (queryString: URLSearchParams) => {
  return fetch(`https://opentdb.com/api.php?${queryString}`);
};
