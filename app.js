// Mock Data
const artists = [
    { id: 1, name: 'Banda A', img: 'https://i.pravatar.cc/150?img=60' },
    { id: 2, name: 'Cantor B', img: 'https://i.pravatar.cc/150?img=33' },
    { id: 3, name: 'Duo C', img: 'https://i.pravatar.cc/150?img=47' },
    { id: 4, name: 'Grupo D', img: 'https://i.pravatar.cc/150?img=12' }
];

const songs = [
    { id: 1, title: 'Noite Estrelada', artist: 'Banda A', albumImg: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=300&h=300&fit=crop', liked: false },
    { id: 2, title: 'Ritmo da Cidade', artist: 'Cantor B', albumImg: 'https://images.unsplash.com/photo-1493225457124-a1a2a5f5f922?w=300&h=300&fit=crop', liked: true },
    { id: 3, title: 'Acústico Fim de Tarde', artist: 'Duo C', albumImg: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=300&h=300&fit=crop', liked: false },
    { id: 4, title: 'Batida Perfeita', artist: 'Grupo D', albumImg: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300&h=300&fit=crop', liked: false },
    { id: 5, title: 'Melodia Suave', artist: 'Banda A', albumImg: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop', liked: true },
    { id: 6, title: 'Eco do Silêncio', artist: 'Cantor B', albumImg: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=300&h=300&fit=crop', liked: false }
];

const feedUpdates = [
    { id: 1, artist: artists[0], type: 'release', content: 'Acabamos de lançar nosso novo single "Noite Estrelada"! Ouçam agora.', time: '2 horas atrás' },
    { id: 2, artist: artists[1], type: 'post', content: 'Obrigado a todos que foram ao show ontem. Vocês são incríveis!', time: '5 horas atrás' },
    { id: 3, artist: artists[2], type: 'playlist', content: 'Criamos uma playlist especial para o fim de semana.', time: '1 dia atrás' }
];

const playlists = [
    { id: 1, name: 'Favoritas de Todos os Tempos', count: 120, img: 'https://images.unsplash.com/photo-1493225457124-a1a2a5f5f922?w=300&h=300&fit=crop' },
    { id: 2, name: 'Para Relaxar', count: 45, img: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=300&h=300&fit=crop' },
    { id: 3, name: 'Treino Pesado', count: 60, img: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300&h=300&fit=crop' }
];

// State
let isPlaying = false;
let currentSong = null;

// DOM Elements
const followedArtistsList = document.getElementById('followed-artists-list');
const feedContainer = document.getElementById('feed-container');
const discoverContainer = document.getElementById('discover-container');
const playlistsContainer = document.getElementById('playlists-container');
const searchResultsContainer = document.getElementById('search-results-container');
const favoriteSongsContainer = document.getElementById('favorite-songs-container');

// Player Elements
const mainPlayBtn = document.getElementById('main-play-btn');
const playerTrackName = document.getElementById('player-track-name');
const playerArtistName = document.getElementById('player-artist-name');
const playerAlbumArt = document.getElementById('player-album-art');
const progressBar = document.getElementById('progress');

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
    renderFollowedArtists();
    renderFeed();
    renderDiscover();
    renderPlaylists();
    renderFavoriteSongs();

    // Setup Search
    const searchInput = document.getElementById('search-input');
    searchInput.addEventListener('input', handleSearch);
});

// Render Functions
function renderFollowedArtists() {
    followedArtistsList.innerHTML = '';
    artists.forEach(artist => {
        const li = document.createElement('li');
        li.className = 'artist-list-item';
        li.innerHTML = `
            <img src="${artist.img}" alt="${artist.name}" class="artist-list-img">
            <span>${artist.name}</span>
        `;
        followedArtistsList.appendChild(li);
    });
}

function renderFeed() {
    feedContainer.innerHTML = '';
    feedUpdates.forEach(update => {
        const div = document.createElement('div');
        div.className = 'feed-item';
        div.innerHTML = `
            <div class="feed-header">
                <img src="${update.artist.img}" alt="${update.artist.name}">
                <div class="feed-meta">
                    <span class="author">${update.artist.name}</span>
                    <span class="time">${update.time}</span>
                </div>
            </div>
            <div class="feed-content">
                <p>${update.content}</p>
            </div>
        `;
        feedContainer.appendChild(div);
    });
}

function createMusicCard(song) {
    return `
        <div class="music-card" onclick="playSong(${song.id})">
            <div class="card-img-container">
                <img src="${song.albumImg}" alt="${song.title}">
                <button class="play-hover-btn" onclick="event.stopPropagation(); playSong(${song.id})">
                    <i class="fas fa-play"></i>
                </button>
            </div>
            <div class="card-title">${song.title}</div>
            <div class="card-subtitle">${song.artist}</div>
        </div>
    `;
}

function renderDiscover() {
    discoverContainer.innerHTML = '';
    songs.forEach(song => {
        discoverContainer.innerHTML += createMusicCard(song);
    });
}

function renderPlaylists() {
    playlistsContainer.innerHTML = '';
    playlists.forEach(pl => {
        playlistsContainer.innerHTML += `
            <div class="music-card">
                <div class="card-img-container">
                    <img src="${pl.img}" alt="${pl.name}">
                </div>
                <div class="card-title">${pl.name}</div>
                <div class="card-subtitle">${pl.count} músicas</div>
            </div>
        `;
    });
}

function renderFavoriteSongs() {
    favoriteSongsContainer.innerHTML = '';
    const likedSongs = songs.filter(s => s.liked);
    likedSongs.forEach(song => {
        favoriteSongsContainer.innerHTML += createMusicCard(song);
    });
}

// Interactivity Functions
function showSection(sectionId, element = null) {
    // Hide all sections
    document.querySelectorAll('.content-section').forEach(sec => {
        sec.style.display = 'none';
    });

    // Remove active class from nav
    document.querySelectorAll('.nav-menu li').forEach(li => {
        li.classList.remove('active');
    });

    // Show selected section
    document.getElementById(`${sectionId}-section`).style.display = 'block';

    // Set active class on nav
    if (element) {
        element.parentElement.classList.add('active');
    }

    // Clear search if navigating away from it
    if(sectionId !== 'search-results') {
        document.getElementById('search-input').value = '';
    }
}

function handleSearch(e) {
    const query = e.target.value.toLowerCase();

    if (query.trim() === '') {
        // Revert to Home if search is cleared
        document.getElementById('search-results-section').style.display = 'none';
        document.getElementById('home-section').style.display = 'block';
        return;
    }

    // Hide all other sections, show search results
    document.querySelectorAll('.content-section').forEach(sec => {
        sec.style.display = 'none';
    });
    document.getElementById('search-results-section').style.display = 'block';

    // Filter songs and artists
    const filteredSongs = songs.filter(song =>
        song.title.toLowerCase().includes(query) ||
        song.artist.toLowerCase().includes(query)
    );

    searchResultsContainer.innerHTML = '';

    if (filteredSongs.length > 0) {
        filteredSongs.forEach(song => {
            searchResultsContainer.innerHTML += createMusicCard(song);
        });
    } else {
        searchResultsContainer.innerHTML = '<p>Nenhum resultado encontrado.</p>';
    }
}

function playSong(id) {
    const song = songs.find(s => s.id === id);
    if (!song) return;

    currentSong = song;
    isPlaying = true;

    // Update Player UI
    playerTrackName.textContent = song.title;
    playerArtistName.textContent = song.artist;
    playerAlbumArt.src = song.albumImg;

    // Update Like button in player based on song status
    const playerLikeBtn = document.querySelector('.player-bar .like-btn');
    if(song.liked) {
        playerLikeBtn.classList.add('liked');
        playerLikeBtn.innerHTML = '<i class="fas fa-heart"></i>';
    } else {
        playerLikeBtn.classList.remove('liked');
        playerLikeBtn.innerHTML = '<i class="far fa-heart"></i>';
    }

    updatePlayPauseButton();
    simulateProgress();
}

function togglePlay() {
    if (!currentSong) return;

    isPlaying = !isPlaying;
    updatePlayPauseButton();
}

function updatePlayPauseButton() {
    if (isPlaying) {
        mainPlayBtn.innerHTML = '<i class="fas fa-pause-circle fa-2x"></i>';
    } else {
        mainPlayBtn.innerHTML = '<i class="fas fa-play-circle fa-2x"></i>';
    }
}

function toggleLike(btn) {
    if (!currentSong) return;

    // Toggle state in mock data
    currentSong.liked = !currentSong.liked;

    // Toggle UI
    if (currentSong.liked) {
        btn.classList.add('liked');
        btn.innerHTML = '<i class="fas fa-heart"></i>';
    } else {
        btn.classList.remove('liked');
        btn.innerHTML = '<i class="far fa-heart"></i>';
    }

    // Re-render favorite songs if on profile page
    renderFavoriteSongs();
}

function createPlaylist() {
    alert('Funcionalidade de criar playlist será implementada em breve!');
}

function shareSong() {
    if(!currentSong) {
        alert('Selecione uma música primeiro.');
        return;
    }
    alert(`Compartilhando: ${currentSong.title} por ${currentSong.artist}`);
}

// Simple simulation for progress bar
let progressInterval;
function simulateProgress() {
    clearInterval(progressInterval);
    let width = 0;
    progressBar.style.width = width + '%';

    progressInterval = setInterval(() => {
        if(isPlaying) {
            width += 0.5;
            if(width > 100) width = 0;
            progressBar.style.width = width + '%';
        }
    }, 1000);
}
