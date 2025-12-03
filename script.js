// TMDB API 설정
const API_KEY = '0f7f69d528cb5d3ea659f87ca7df150d';
const API_BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

// 헤더 스크롤 효과
const header = document.querySelector('.header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  
  if (currentScroll > 100) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
  
  lastScroll = currentScroll;
});

// 영화 데이터 가져오기
async function fetchPopularMovies() {
  try {
    const response = await fetch(
      `${API_BASE_URL}/movie/popular?api_key=${API_KEY}&language=ko-KR&page=1`
    );
    
    if (!response.ok) {
      throw new Error('영화 데이터를 가져오는데 실패했습니다.');
    }
    
    const data = await response.json();
    return data.results;
  } catch (error) {
    console.error('Error fetching movies:', error);
    return [];
  }
}

// 영화 카드 생성
function createMovieCard(movie) {
  const card = document.createElement('div');
  card.className = 'movie-card';
  
  const posterUrl = movie.poster_path 
    ? `${IMAGE_BASE_URL}${movie.poster_path}`
    : null;
  
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A';
  
  card.innerHTML = `
    ${posterUrl 
      ? `<img src="${posterUrl}" alt="${movie.title}" class="movie-poster" loading="lazy">`
      : `<div class="movie-poster-placeholder">포스터 없음</div>`
    }
    <div class="movie-info">
      <h3 class="movie-title">${movie.title}</h3>
      <div class="movie-rating">
        <svg class="movie-rating-star" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
        <span>${rating}</span>
      </div>
      ${movie.overview ? `<p class="movie-overview">${movie.overview}</p>` : ''}
    </div>
  `;
  
  return card;
}

// 영화 목록 렌더링
async function renderMovies() {
  const container = document.getElementById('moviesContainer');
  
  // 로딩 표시
  container.innerHTML = '<div class="loading">영화를 불러오는 중...</div>';
  
  const movies = await fetchPopularMovies();
  
  if (movies.length === 0) {
    container.innerHTML = '<div class="loading">영화를 불러올 수 없습니다.</div>';
    return;
  }
  
  // 로딩 제거 및 영화 카드 추가
  container.innerHTML = '';
  
  movies.forEach(movie => {
    const card = createMovieCard(movie);
    container.appendChild(card);
  });
}

// 페이지 로드 시 영화 목록 렌더링
document.addEventListener('DOMContentLoaded', () => {
  renderMovies();
});

// 이미지 로드 에러 처리
document.addEventListener('error', (e) => {
  if (e.target.classList.contains('movie-poster')) {
    e.target.style.display = 'none';
    const placeholder = document.createElement('div');
    placeholder.className = 'movie-poster-placeholder';
    placeholder.textContent = '포스터 없음';
    e.target.parentElement.appendChild(placeholder);
  }
}, true);
